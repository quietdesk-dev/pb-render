// kit/wide/v3l216.js (W1g 12-18 fix: boards 47% -> ~28%, people in real places, the orbit seats him behind the desk, frame 0 alive; W1c 12-18: s216 "What If You Yawned So Wide Your Jaw Got Stuck"; U1 skeleton + the 12-17 creator rules). Shot list: Videos\Powerbound\shorts-v3\READY-1218\s216-SHOTLIST.md.
// Real-people look (real.js). Library sets only: class_a / class_b + the NEW class_orb orbit (kit/lib/orbits.json), clinic_a/b/c (the flash-forward + the fix), car_s / car_p, + 5 boards (kit/lib/boards216.js).
// His mouth stays locked open (act jaw216) in EVERY view from "stuck" until the doctor pushes it back ("in"); clamp216 = the ending (hand over the mouth).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carRider, carDriver, carSeat, carBelt, fitText, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf } from './people.js';
import * as BX from '../lib/boards216.js';
const ANG = ['class_a', 'class_b', 'class_orb', 'clinic_a', 'clinic_c', 'clinic_w', 'car_s', 'car_p'];
const X = await S0('s216-yawn-jaw-stuck', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.stu = { ...REAL_CAST.guyB, kind: 'tee', top: '#E8503A', pants: '#2F4C82' };   // him: blonde, red tee (the same skin in every view)
CAST.mom = { ...REAL_CAST.girlD }; CAST.doc = { ...REAL_CAST.docB }; CAST.m1 = { ...REAL_CAST.girlC }; CAST.m2 = { ...REAL_CAST.guyE };
// ---- acts. jaw216: a stretch + yawn (arms up and out from the shoulders), then at lockAt the mouth FREEZES open; {wave} flails his hands, {unlockAt} = the doctor pushes it back in ----
// W1g 12-18: {dur, lin} = a slower stretch (frame 0 grows through the whole first second), {sway} = the torso sways with it, {trem} = the arms shiver at the top of the stretch, {nod} = a nod
ACTIONS.jaw216 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), at = o.at ?? -9, lk = o.lockAt ?? 99, x0 = cl((t - at) / (o.dur ?? 0.5)), k = o.lin ? x0 : ss(x0), lm = ss((t - lk) / 0.12);
  if (o.sway) P.lean += o.sway * sin(t * 9) * k * (1 - lm); if (o.nod) P.head += o.nod * (0.5 + 0.5 * sin(t * 8));
  const S = shoulderOf(P), up = k * (1 - ss((t - lk) / 0.6)) * (o.noStretch ? 0 : 1);
  const unl = o.unlockAt != null ? ss((t - o.unlockAt) / 0.15) : 0; P.head -= 0.28 * k * (1 - 0.5 * lm) * (1 - unl); P.lean -= 0.05 * k * (1 - unl); P.mouth = 0.95 * k; if (o.unlockAt != null && t >= o.unlockAt) P.mouth = 0.95 * (1 - ss((t - o.unlockAt) / 0.15));
  P.ex = o.unlockAt != null && t >= o.unlockAt ? 'tired' : (lm > 0.4 || (k > 0.5 && o.shock) ? (o.ex || 'shocked') : 'tired');
  const wv = o.wave && lm > 0.5 ? 1 : 0, ph = t * 9;
  const F = [lerp(S[0] + 26, S[0] + 58, up), lerp(S[1] + 62, S[1] - 44, up)], B = [lerp(S[0] - 6, S[0] - 38, up), lerp(S[1] + 62, S[1] - 44, up)];
  if (wv || (o.wave && at < -5)) { F[0] = S[0] + 58 + 16 * sin(ph); F[1] = S[1] + 4 + 14 * cos(ph * 0.8); B[0] = S[0] - 4 + 14 * sin(ph * 0.9 + 1); B[1] = S[1] + 40 + 12 * cos(ph); }
  if (o.trem && up > 0.4) { const a = o.trem * up; F[0] += a * sin(t * 23); F[1] += a * cos(t * 19); B[0] += a * sin(t * 21 + 1); B[1] += a * cos(t * 17 + 2); }
  reach(P, 'F', F, 0); reach(P, 'B', B, 0); return P; };
// W1g: bored in class, nodding off (the head sinks, then jerks back up), the torso slumps with it
ACTIONS.bored216 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), c = ((t + 0.3) * 1.25) % 1, nod = c < 0.72 ? ss(c / 0.72) : 1 - ss((c - 0.72) / 0.28); P.head += 0.32 * nod; P.lean += 0.08 * nod; P.ex = 'tired'; P.mouth = 0; return P; };
// W1g: the next day, sitting up, rubbing his sore jaw (the hand stays on the jaw, below the eyes)
ACTIONS.rub216 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o); P.head += 0.08 * sin(t * 3.2); const S = shoulderOf(P), k = ss((t - (o.at ?? 0)) / 0.3), T = [S[0] + 24 + 3 * sin(t * 8), S[1] - 13 + 2 * cos(t * 8)];   // at his jaw line in the 34-deg view (+12 sat on the cheek but folded the ELBOW 157 deg; +28,-12 in render 1 sat beside the shoulder)
  reach(P, 'F', [lerp(S[0] + 26, T[0], k), lerp(S[1] + 62, T[1], k)], 1.5); P.hF = 'palm'; P.ex = 'worried'; P.mouth = 0; return P; };
// the ending: the next day, a hand clamps over his mouth, eyes wide (the hand sits on the mouth, below the eyes)
ACTIONS.clamp216 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), k = ss((t - (o.at ?? 0.05)) / 0.18); P.lean += 0.05 * k * sin(t * 15); const S = shoulderOf(P);   // W1g: he shakes (mm-mm) behind his hand P.mouth = 0.95 * (1 - k); P.ex = 'shocked'; P.head += 0.05 * k;
  // W1g: o.mx = the mouth x from the shoulder (front view class_a: -7 = the mouth, measured on gate stills: 1 unit ~ 0.033 head radii; the old +30 put the hand beside his head)
  const M = [S[0] + (o.mx ?? 30), S[1] - (o.my ?? 18)]; reach(P, 'F', [lerp(S[0] + 26, M[0], k), lerp(S[1] + 62, M[1], k)], 1.5); P.hF = 'palm'; return P; };
// the doctor: both hands to his jaw (target = local px, set from the placement), then away
ACTIONS.push216 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ...o, ex: 'focus' }), S = shoulderOf(P), tg = o.target || [S[0] + 60, S[1] + 30], k = ss((t - (o.at ?? 0.2)) / 0.4) * (1 - ss((t - (o.out ?? 99)) / 0.3)); P.head += 0.06 * k;
  reach(P, 'F', [lerp(S[0] + 26, tg[0], k), lerp(S[1] + 62, tg[1], k)], 0); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {}, seats = {};
  const sitQ = (ang, p, act, o) => { sit(ang, { p, act, o }); return p; };
  const sit = (ang, q) => { (seats[ang] = seats[ang] || []).push(carSeat(X, q)); return q; };
  // ---- word times (the cloud take; every cut sits on or near a word) ----
  const tCut2 = w(1, 'stuck') - 0.15, t3 = w(2, 'In') - 0.05, tP = w(2, 'puts') - 0.05, t5 = w(3, 'Ten') - 0.08, tJ0 = w(3, 'yawn') + 0.12, tJ1 = w(4, 'and') - 0.05, tLocks = w(4, 'locks');
  const tD0 = w(5, 'or') - 0.45, tDr = w(5, 'starts') - 0.05, tS0 = w(6, 'The') - 0.15, tC0 = w(7, 'His') - 0.18, tC1 = w(7, 'ER') - 0.1, tK0 = L0(8), tK1 = w(8, 'and') - 0.1, tW1 = tK1 + 0.9, tN0 = w(9, 'Next') - 0.3, tN1 = w(9, 'movie') - 0.22, tCl = w(9, 'clamps') - 0.1, tIn = w(8, 'in');
  // the desk rule (s213): the rig sits with its head 0.4 m over the desk top; the desk (layer mid) hides him below
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  // W1g ORBIT SEAT: class_orb is ONE baked layer (no 'mid' desk to hide him). He now sits at the SAME spot as in class_a (desk(LO) = a point on the
  // pivot's vertical axis, so it stays pixel-locked in every orbit frame) and is clipped at the desk's FAR edge (projected from the orbit camera:
  // plate y 2003 at -8..0 deg, ~2025 under him at 46 deg), so the baked desk is in front of him instead of him floating over it.
  const LO = 'class_orb', DESK_EDGE = (deg) => deg > 30 ? 2020 : deg > 10 ? 2012 : 2004;
  // ---------- V1 frame 0: class_a, the yawn already starting at his desk and GROWING the whole first view (slow stretch + sway + shiver); on "stuck" it FREEZES ----------
  const CA = 'class_a', CAO = { seated: 1, at: -0.15, dur: 1.0, lin: 1, sway: 0.06, trem: 6, lockAt: 1.95 }, pa = sitQ(CA, X.place(CA, desk(CA), 'stu', 'jaw216', CAO, 0.25, 1), 'jaw216', CAO), zA = X.headZ(pa, 380), clipA = pt(CA, 'deskTop')[1] + 30;
  X.shot(CA, 0, tCut2, { label: '1 he yawns at his desk, the jaw freezes', cam: X.KC(0, [[0, pa.hx + 0.3 * pa.r, pa.hy + 140 / zA, zA * 0.97], [tCut2, pa.hx + 0.25 * pa.r, pa.hy + 140 / (zA * 1.05), zA * 1.05]]),
    people: [X.who('me', pa, [[0, 'jaw216', CAO]], { clipBelow: clipA })], fore: [layer(CA, 'mid')] });
  // ---------- V2 "stuck. Here's what happened.": flash-forward, the ER exam table (clinic_a): him sitting there, mouth locked open ----------
  const KA = 'clinic_a', KO = { seated: 1, dangle: 1, swing: 0.05, at: -9, lockAt: -9, wave: 1, ex: 'shocked' }, pk = X.place(KA, 'patHip', 'stu', 'jaw216', KO, 0.25, 1, { by: 'hip' }), zK = X.headZ(pk, 330); (SE[KA] = SE[KA] || []).push(clinicSeat(X, { p: pk, act: 'jaw216', o: KO }));
  X.whip(tCut2, { dx: 150 });
  X.shot(KA, tCut2, t3, { label: '2 flash-forward: the ER, mouth locked open', cam: X.KC(tCut2, [[tCut2, pk.hx - 0.6 * pk.r, pk.hy + 2.0 * pk.r, zK * 0.98], [t3, pk.hx - 0.6 * pk.r, pk.hy + 1.95 * pk.r, zK * 1.05]]), people: [X.who('me', pk, [[tCut2 - 0.5, 'jaw216', KO]])] });
  // ---------- V3 "In class, the teacher": class_a, bored, nodding off at his desk (people, not a board) ----------
  const BO = { seated: 1 }, pb3 = sitQ(CA, X.place(CA, desk(CA), 'stu', 'bored216', BO, 0.25, 1), 'bored216', BO), z3 = X.headZ(pb3, 380);
  X.whip(t3, { dx: -150 });
  X.shot(CA, t3, tP, { label: '3 in class: he nods off at his desk', cam: X.KC(t3, [[t3, pb3.hx + 0.3 * pb3.r, pb3.hy + 140 / z3, z3 * 0.97], [tP, pb3.hx + 0.25 * pb3.r, pb3.hy + 140 / (z3 * 1.04), z3 * 1.04]]),
    people: [X.who('me', pb3, [[t3 - 0.5, 'bored216', BO]], { clipBelow: clipA })], fore: [layer(CA, 'mid')] });
  // ---------- V4 "puts on a two-hour movie about rocks": the TV insert: the teacher's arm clicks it ON, the rock movie + 2:00:00, the class nodding off in front ----------
  X.whip(tP, { zoom: 0.14 });
  X.board(BX.tvBoard, tP, t5, { label: '4 board: the teacher puts on the rock movie', bg: '#2A1E5A', o: { t: '2:00:00', on: 1, heads: 'nod' }, cam: X.KC(tP, [[tP, 540, 980, 1.0], [t5, 540, 960, 1.06]], false) });
  // ---------- V5 ORBIT "Ten minutes in, he lets out a giant yawn": the camera travels 54 deg around him at his desk, from his right side (46) to the front-left (-8) ----------
  const OR = X.orbit(LO, t5, tJ0, { yaw0: 0, u: (x) => 1 - ss(x) }), OO = { seated: 1, at: w(3, 'giant') - 0.2 - t5, lockAt: 99 }, po = sitQ(LO, X.place(LO, desk(LO), 'stu', 'jaw216', OO, 0.25, 1), 'jaw216', OO), zO = X.headZ(po, 400);
  X.whip(t5, { dx: -150 });
  X.shot(LO, t5, tJ0, { label: '5 the yawn (orbit: the camera travels around him)', so: OR.so, cam: X.KC(t5, [[t5, po.hx, po.hy + 1.5 * po.r, zO * 0.97], [tJ0, po.hx, po.hy + 1.6 * po.r, zO * 1.02]]),
    people: [{ ...X.who('me', po, [[t5, 'jaw216', OO]], { clipBelow: DESK_EDGE(20) }), yawAt: OR.yawAt }] });
  // ---------- V6 "slides out of its joint and locks": the cutaway, the jaw bone slides past its bump and jams (red), then keeps bouncing off it ----------
  X.whip(tJ0, { zoom: 0.16 });
  X.board(BX.jawBoard, tJ0, tJ1, { label: '6 board: the jaw bone slides out of the joint and jams', bg: '#BFD8F0', cam: X.KC(tJ0, [[tJ0, 540, 960, 1.0], [tJ1, 540, 1000, 1.08]], false) });
  // ---------- V7 "locks wide open. He can't close his mouth": class_b (3/4 right), mouth frozen, he waves his hands, tries to talk ----------
  const CB = 'class_b', CBO = { seated: 1, at: -9, lockAt: -9, wave: 1 }, pb = sitQ(CB, X.place(CB, desk(CB, 'head', 2240), 'stu', 'jaw216', CBO, 0.25, 1), 'jaw216', CBO), zB = X.headZ(pb, 360);
  X.whip(tJ1, { dx: 150 });
  X.shot(CB, tJ1, tD0, { label: '7 mouth frozen open, hands waving, he cannot talk', cam: X.KC(tJ1, [[tJ1, pb.hx + 0.3 * pb.r, pb.hy + 140 / zB, zB * 0.97], [tD0, pb.hx + 0.25 * pb.r, pb.hy + 140 / (zB * 1.05), zB * 1.05]]),
    people: [X.who('me', pb, [[tJ1 - 0.5, 'jaw216', CBO]], { clipBelow: 2250 })], fore: [layer(CB, 'mid')] });
  // ---------- V8 "or talk, and he starts drooling": class_orb held at -8 deg (front-left, ~49 deg from class_b), still waving, a string of drool grows from his lip to the desk ----------
  const OR8 = X.orbit(LO, tD0, tS0, { yaw0: 0, u: () => 0 }), O8 = { seated: 1, at: -9, lockAt: -9, wave: 1 }, p8 = sitQ(LO, X.place(LO, desk(LO), 'stu', 'jaw216', O8, 0.25, 1), 'jaw216', O8), z8 = X.headZ(p8, 400);
  const drool = (pp, act, oo, tA, tD) => (g, tl, v, t) => { if (t < tD) return; const hd = X.jointAt(pp, act, t - tA, oo, 'Hd'), r = pp.r, x0 = hd[0] + 0.1 * r, y0 = hd[1] + 0.72 * r, L = max(0, DESK_EDGE(-8) - 10 - y0) * ss((t - tD) / 0.9), wob = 0.06 * r * sin(t * 6);
    g.save(); g.lineCap = 'round'; for (const [c, lw] of [['rgba(40,60,90,0.6)', 0.11 * r], ['rgba(215,238,255,0.95)', 0.075 * r]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + wob, y0 + L * 0.5, x0 + wob * 0.5, y0 + L); g.stroke(); }
    g.fillStyle = 'rgba(215,238,255,0.95)'; g.beginPath(); g.ellipse(x0 + wob * 0.5, y0 + L + 0.04 * r, 0.075 * r, 0.1 * r, 0, 0, 7); g.fill(); g.restore(); };
  X.whip(tD0, { dx: -150 });
  X.shot(LO, tD0, tS0, { label: '8 he cannot talk and starts drooling (front-left)', so: OR8.so, cam: X.KC(tD0, [[tD0, p8.hx - 0.2 * p8.r, p8.hy + 1.7 * p8.r, z8 * 0.98], [tS0, p8.hx - 0.2 * p8.r, p8.hy + 1.6 * p8.r, z8 * 1.06]]),
    people: [{ ...X.who('me', p8, [[tD0 - 0.5, 'jaw216', O8]], { clipBelow: DESK_EDGE(-8) }), yawAt: OR8.yawAt }], fore: [drool(p8, 'jaw216', O8, tD0 - 0.5, tDr)] });
  // ---------- V9 "The whole class turns around and stares": the board (the set seats only 3): rows of students flip, back row first, over the whole beat ----------
  X.whip(tS0, { zoom: 0.14 });
  X.board(BX.crowdBoard, tS0, tC0, { label: '9 board: the whole class turns around and stares', bg: '#F2B33D', cam: X.KC(tS0, [[tS0, 540, 960, 1.0], [tC0, 540, 990, 1.05]], false) });
  // ---------- V10 "His mom drives him to the ER": car_s, mom at the wheel in profile, worried, swerving + white knuckles ----------
  const CS = 'car_s', qM = sit(CS, carDriver(X, CS, 'mom', 1, { steer: [[0.5, 0], [0.75, 0.6], [1.05, -0.4], [1.35, 0.5], [1.65, -0.3], [1.95, 0.25]], jolt: [1.2], shake: 0.6, ex: 'worried' })), pM = qM.p, zM = X.headZ(pM, 400);
  X.whip(tC0, { dx: 150 });
  X.shot(CS, tC0, tC1, { label: '10 mom drives him to the ER (profile at the wheel)', cam: X.KC(tC0, [[tC0, pM.hx + 0.9 * pM.r * pM.f, pM.hy + 1.5 * pM.r, zM * 0.98], [tC1, pM.hx + 0.9 * pM.r * pM.f, pM.hy + 1.45 * pM.r, zM * 1.04]]), people: [X.who('mom', pM, [[tC0 - 0.5, qM.act, qM.o]])], fore: [layer(CS, 'console')] });
  // ---------- V11 "mouth hanging open": car_p, him in the passenger seat, mouth open, belted, hands flapping at his mouth ----------
  const CP = 'car_p', CPO = { at: -9, lockAt: -9, noStretch: 1, wave: 1, ex: 'worried' }, qC = sit(CP, carRider(X, CP, 'stu', -1, 'jaw216', CPO)), pC = qC.p, zC = X.headZ(pC, 400);
  X.whip(tC1, { dx: -150 });
  X.shot(CP, tC1, tK0, { label: '11 mouth hanging open in the passenger seat', cam: X.KC(tC1, [[tC1, pC.hx, pC.hy + 0.15 * pC.r, zC * 0.98], [tK0, pC.hx, pC.hy + 0.1 * pC.r, zC * 1.04]]),
    people: [X.who('me', pC, [[tC1 - 0.5, qC.act, qC.o]])], fore: [carBelt(X, CP, { ...qC, o: qC.o }, tC1 - 0.5, 'beltTopP', 'beltLowP'), layer(CP, 'dash')] });
  // ---------- V12 "A doctor pushes his jaw back in": clinic_c two-shot; both her hands go to his jaw, it CLICKS shut on "in" ----------
  const KC = 'clinic_c', PO = { seated: 1, dangle: 1, swing: 0.05, at: -9, lockAt: -9, noStretch: 1, unlockAt: tIn - tK0 + 0.04 };
  const pPat = X.place(KC, 'patHip', 'stu', 'jaw216', PO, 0.25, 1, { by: 'hip' });
  const hd = X.jointAt(pPat, 'jaw216', 0.2, PO, 'Hd'), mw = [hd[0] + 0.1 * pPat.r, hd[1] + 0.55 * pPat.r];   // his mouth in world px
  let pDoc = X.place(KC, 'docHip', 'doc', 'push216', { seated: 1, dangle: 1 }, 0.25, -1, { by: 'hip' });
  const tgt = [(mw[0] - pDoc.x) / (pDoc.sc * pDoc.f), (mw[1] - pDoc.y) / pDoc.sc], DO = { seated: 1, dangle: 1, target: tgt, at: w(8, 'pushes') - tK0 - 0.1, out: tIn - tK0 + 0.2 };
  pDoc = X.place(KC, 'docHip', 'doc', 'push216', DO, 0.25, -1, { by: 'hip' });
  (SE[KC] = SE[KC] || []).push(clinicSeat(X, { p: pPat, act: 'jaw216', o: PO }), clinicSeat(X, { p: pDoc, act: 'push216', o: DO }));
  const zT = min(X.headZ(pPat, 300), 1080 / (abs(pDoc.hx - pPat.hx) + 4.4 * pPat.r)), cxT = (pPat.hx - pPat.r + pDoc.hx + pDoc.r) / 2, cyT = (pPat.hy + pDoc.hy) / 2 + 1.0 * pPat.r;
  X.whip(tK0, { dx: 150 });
  X.shot(KC, tK0, tK1, { label: '12 the doctor pushes his jaw back in (click)', cam: X.KC(tK0, [[tK0, cxT, cyT, zT * 0.98], [tK1, cxT, cyT - 0.06 * pPat.r, zT * 1.04]]),
    people: [X.who('me', pPat, [[tK0 - 0.5, 'jaw216', PO]]), X.who('doc', pDoc, [[tK0 - 0.5, 'push216', DO]])] });
  // ---------- V13 "says no big yawns": clinic_w (a new side, 55 deg from the two-shot): the doctor wags her finger, he nods, mouth shut (a wide, 0.9 s; the nodding medium after it keeps the second alive) ----------
  const KW = 'clinic_w', WP = { seated: 1, dangle: 1, swing: 0.35, at: -9, lockAt: -9, noStretch: 1, unlockAt: -9, nod: 0.28, ex: 'tired' }, WO = { seated: 1, dangle: 1, swing: 0.25, ex: 'calm' };
  const pWp = X.place(KW, 'patHip', 'stu', 'jaw216', WP, 0.25, 1, { by: 'hip' }), pW = X.place(KW, 'docHip', 'doc', 'wag', WO, 0.25, -1, { by: 'hip' });
  (SE[KW] = SE[KW] || []).push(clinicSeat(X, { p: pWp, act: 'jaw216', o: WP }), clinicSeat(X, { p: pW, act: 'wag', o: WO }));
  const wx0 = pt(KW, 'roll')[0] - 40, wx1 = pW.hx + 1.3 * pW.r, zW = 1040 / (wx1 - wx0), cxW = (wx0 + wx1) / 2, cyW = (pWp.hy + pW.hy) / 2 + 140 / zW;
  X.whip(tK1, { dx: -150 });
  X.shot(KW, tK1, tW1, { label: '13 no big yawns (wide, finger wag)', cam: X.KC(tK1, [[tK1, cxW, cyW, zW], [tW1, cxW, cyW, zW * 1.03]]), people: [X.who('me', pWp, [[tK1 - 0.5, 'jaw216', WP]]), X.who('doc', pW, [[tK1 - 0.4, 'wag', WO]])] });
  // ---------- V13b "for weeks": clinic_a again, now HIM alone (the main subject changes from the doctor): mouth shut, nodding, the fix holds ----------
  const NO = { seated: 1, dangle: 1, swing: 0.05, at: -9, lockAt: -9, noStretch: 1, unlockAt: -9, nod: 0.16, ex: 'tired' }, pk2 = X.place(KA, 'patHip', 'stu', 'jaw216', NO, 0.25, 1, { by: 'hip' }); SE[KA].push(clinicSeat(X, { p: pk2, act: 'jaw216', o: NO }));
  X.whip(tW1, { dx: 150 });
  X.shot(KA, tW1, tN0, { label: '13b for weeks: he nods, mouth shut', cam: X.KC(tW1, [[tW1, pk2.hx - 0.6 * pk2.r, pk2.hy + 2.0 * pk2.r, zK], [tN0, pk2.hx - 0.6 * pk2.r, pk2.hy + 1.95 * pk2.r, zK * 1.04]]), people: [X.who('me', pk2, [[tW1 - 0.5, 'jaw216', NO]])] });
  // ---------- V14 "Next day, the teacher says today's movie": class_orb held at 34 deg (exact frame o11) (his right side; at 46 the globe sat right behind his head like a helmet), he sits up rubbing his sore jaw; a NEXT DAY tag ----------
  const OR14 = X.orbit(LO, tN0, tN1, { yaw0: 0, u: () => 11 / 14 }), RO = { seated: 1, at: 0.0 }, p14 = sitQ(LO, X.place(LO, desk(LO), 'stu', 'rub216', RO, 0.25, 1), 'rub216', RO), z14 = X.headZ(p14, 400);
  X.whip(tN0, { dx: -150 });
  X.shot(LO, tN0, tN1, { label: '14 next day: he rubs his jaw, worried', so: OR14.so, cam: X.KC(tN0, [[tN0, p14.hx, p14.hy + 1.5 * p14.r, z14 * 0.98], [tN1, p14.hx, p14.hy + 1.45 * p14.r, z14 * 1.04]]),
    people: [{ ...X.who('me', p14, [[tN0, 'rub216', RO]], { clipBelow: DESK_EDGE(36) }), yawAt: OR14.yawAt }] });
  X.over.push((g, t) => { if (t < tN0 || t >= tN1) return; const k = ss((t - tN0) / 0.3); g.save(); g.translate(540, 300); g.scale(0.8 + 0.2 * k, 0.8 + 0.2 * k); g.globalAlpha = k;
    g.fillStyle = '#120e18'; g.beginPath(); g.roundRect(-250, -62, 500, 124, 40); g.fill(); g.fillStyle = '#FFE14A'; g.beginPath(); g.roundRect(-240, -52, 480, 104, 32); g.fill(); fitText(g, 'NEXT DAY', 0, 0, 420, 76, { col: '#120e18' }); g.restore(); });
  // ---------- V15 "is three hours": the TV at 3:00:00, the 3 HOURS stamp, the front row jolts upright and shakes their heads ----------
  X.whip(tN1, { zoom: 0.16 });
  X.board(BX.tvBoard, tN1, tCl, { label: '15 board: the 3 hour movie', bg: '#2A1E5A', o: { t: '3:00:00', big: 1, heads: 'pop' }, cam: X.KC(tN1, [[tN1, 540, 1000, 1.0], [tCl, 540, 960, 1.07]], false) });
  // ---------- V16 "He clamps his mouth shut": class_a front (another family than class_orb; ~35 deg from the 36-deg view, a board between), his hand slaps over his mouth, eyes wide, mm-mm (the callback) ----------
  const EO = { seated: 1, at: 0.05, mx: -7, my: 15 }, pe = sitQ(CA, X.place(CA, desk(CA), 'stu', 'clamp216', EO, 0.25, 1), 'clamp216', EO), ze = X.headZ(pe, 340);
  X.whip(tCl, { dx: -150 });
  X.shot(CA, tCl, END, { label: '16 he clamps his mouth shut (callback)', cam: X.KC(tCl, [[tCl, pe.hx + 0.3 * pe.r, pe.hy + 140 / ze, ze * 0.98], [END, pe.hx + 0.25 * pe.r, pe.hy + 140 / (ze * 1.05), ze * 1.05]]),
    people: [X.who('me', pe, [[tCl, 'clamp216', EO]], { clipBelow: clipA })], fore: [layer(CA, 'mid')] });
  // ---------- plates ----------
  for (const a of ANG) regPlate(a, () => { (SE[a] || []).forEach((f) => f && f()); (seats[a] || []).forEach((f) => f()); });
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's ...") ----------
  X.caps({ em: ['yawned', 'stuck', 'jaw', 'rocks', 'yawn', 'locks', 'talk', 'drooling', 'stares', 'er', 'back', 'weeks', 'three', 'clamps'], yAt: () => 1400 });
  X.sf(tCut2 - 0.1, 'whoosh', -11); X.sf(t5 - 0.1, 'whoosh', -11); X.sf(tC0 - 0.1, 'whoosh', -11); X.sf(tN0 - 0.1, 'whoosh', -11);
  X.sf(tP + 0.42, 'pop', -18); X.sf(w(3, 'giant'), 'strain', -16); X.sf(tLocks, 'lowhit', -10); X.sf(tIn + 0.02, 'pop', -8); X.sf(tN1 + 0.2, 'ding', -14); X.sf(tCl + 0.05, 'thump', -8);
  return X.done({ music: { t0: 0, t1: tCl }, beds: [[0, tCut2, 'room'], [tK0, tN0, 'ward']] });
}
