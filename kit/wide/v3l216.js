// kit/wide/v3l216.js (W1c 12-18: s216 "What If You Yawned So Wide Your Jaw Got Stuck"; U1 skeleton + the 12-17 creator rules). Shot list: Videos\Powerbound\shorts-v3\READY-1218\s216-SHOTLIST.md.
// Real-people look (real.js). Library sets only: class_a / class_b + the NEW class_orb orbit (kit/lib/orbits.json), clinic_a/b/c (the flash-forward + the fix), car_s / car_p, + 5 boards (kit/lib/boards216.js).
// His mouth stays locked open (act jaw216) in EVERY view from "stuck" until the doctor pushes it back ("in"); clamp216 = the ending (hand over the mouth).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carRider, carDriver, carSeat, carBelt, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf } from './people.js';
import * as BX from '../lib/boards216.js';
const ANG = ['class_a', 'class_b', 'class_orb', 'clinic_a', 'clinic_c', 'clinic_b', 'car_s', 'car_p'];
const X = await S0('s216-yawn-jaw-stuck', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.stu = { ...REAL_CAST.guyB, kind: 'tee', top: '#E8503A', pants: '#2F4C82' };   // him: blonde, red tee (the same skin in every view)
CAST.mom = { ...REAL_CAST.girlD }; CAST.doc = { ...REAL_CAST.docB }; CAST.m1 = { ...REAL_CAST.girlC }; CAST.m2 = { ...REAL_CAST.guyE };
// ---- acts. jaw216: a stretch + yawn (arms up and out from the shoulders), then at lockAt the mouth FREEZES open; {wave} flails his hands, {unlockAt} = the doctor pushes it back in ----
ACTIONS.jaw216 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), at = o.at ?? -9, lk = o.lockAt ?? 99, k = ss((t - at) / 0.5), lm = ss((t - lk) / 0.12), up = k * (1 - lm) * (o.noStretch ? 0 : 1);
  P.head -= 0.28 * k * (1 - 0.5 * lm); P.lean -= 0.05 * k; P.mouth = 0.95 * k; if (o.unlockAt != null && t >= o.unlockAt) P.mouth = 0.95 * (1 - ss((t - o.unlockAt) / 0.15));
  P.ex = o.unlockAt != null && t >= o.unlockAt ? 'tired' : (lm > 0.4 || (k > 0.5 && o.shock) ? (o.ex || 'shocked') : 'tired');
  const wv = o.wave && lm > 0.5 ? 1 : 0, ph = t * 9;
  const F = [lerp(S[0] + 26, S[0] + 34, up), lerp(S[1] + 62, S[1] - 78, up)], B = [lerp(S[0] - 6, S[0] - 30, up), lerp(S[1] + 62, S[1] - 78, up)];
  if (wv || (o.wave && at < -5)) { F[0] = S[0] + 58 + 16 * sin(ph); F[1] = S[1] + 4 + 14 * cos(ph * 0.8); B[0] = S[0] - 4 + 14 * sin(ph * 0.9 + 1); B[1] = S[1] + 40 + 12 * cos(ph); }
  reach(P, 'F', F, 0); reach(P, 'B', B, 0); return P; };
// the ending: the next day, a hand clamps over his mouth, eyes wide (the hand sits on the mouth, below the eyes)
ACTIONS.clamp216 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss((t - (o.at ?? 0.05)) / 0.18); P.mouth = 0.95 * (1 - k); P.ex = 'shocked'; P.head += 0.05 * k;
  const M = [S[0] + 30, S[1] - 18]; reach(P, 'F', [lerp(S[0] + 26, M[0], k), lerp(S[1] + 62, M[1], k)], 1.5); P.hF = 'palm'; return P; };
// the doctor: both hands to his jaw (target = local px, set from the placement), then away
ACTIONS.push216 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ...o, ex: 'focus' }), S = shoulderOf(P), tg = o.target || [S[0] + 60, S[1] + 30], k = ss((t - (o.at ?? 0.2)) / 0.4) * (1 - ss((t - (o.out ?? 99)) / 0.3)); P.head += 0.06 * k;
  reach(P, 'F', [lerp(S[0] + 26, tg[0], k), lerp(S[1] + 62, tg[1], k)], 0); reach(P, 'B', [lerp(S[0] - 6, tg[0] - 12, k), lerp(S[1] + 62, tg[1] + 12, k)], 0); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {}, seats = {};
  const sit = (ang, q) => { (seats[ang] = seats[ang] || []).push(carSeat(X, q)); return q; };
  // ---- word times (the cloud take; every cut sits on or near a word) ----
  const tCut2 = w(1, 'stuck') - 0.15, t3 = w(2, 'In') - 0.05, t4 = w(2, 'two-hour') - 0.05, t5 = w(3, 'Ten') - 0.08, tJ0 = w(3, 'yawn') + 0.12, tJ1 = w(4, 'and') - 0.05, tLocks = w(4, 'locks');
  const tD0 = w(5, 'or') - 0.45, tS0 = w(6, 'The') - 0.15, tC0 = w(7, 'His') - 0.18, tC1 = w(7, 'ER') - 0.1, tK0 = L0(8), tK1 = w(8, 'and') - 0.1, tN0 = w(9, 'Next') - 0.14, tN1 = w(9, 'movie') - 0.1, tCl = w(9, 'clamps') - 0.1, tIn = w(8, 'in');
  // the desk rule (s213): the rig sits with its head 0.4 m over the desk top; the desk (layer mid) hides him below
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  // ---------- V1 frame 0: class_a, mid-yawn at his desk, arms stretched up; on "stuck" the mouth FREEZES and the eyes go wide ----------
  const CA = 'class_a', CAO = { seated: 1, at: -0.4, lockAt: 1.95 }, pa = X.place(CA, desk(CA), 'stu', 'jaw216', CAO, 0.25, 1), zA = X.headZ(pa, 400), clipA = pt(CA, 'deskTop')[1] + 30;
  X.shot(CA, 0, tCut2, { label: '1 he yawns at his desk, the jaw freezes', cam: X.KC(0, [[0, pa.hx + 0.3 * pa.r, pa.hy + 140 / zA, zA * 0.97], [tCut2, pa.hx + 0.25 * pa.r, pa.hy + 140 / (zA * 1.05), zA * 1.05]]),
    people: [X.who('me', pa, [[0, 'jaw216', CAO]], { clipBelow: clipA })], fore: [layer(CA, 'mid')] });
  // ---------- V2 "stuck. Here's what happened.": flash-forward, the ER exam table (clinic_a): him sitting there, mouth locked open, a nurse's tape on the arm ----------
  const KA = 'clinic_a', KO = { seated: 1, dangle: 1, swing: 0.05, at: -9, lockAt: -9, wave: 1, ex: 'shocked' }, pk = X.place(KA, 'patHip', 'stu', 'jaw216', KO, 0.25, 1, { by: 'hip' }), zK = X.headZ(pk, 330); (SE[KA] = SE[KA] || []).push(clinicSeat(X, { p: pk, act: 'jaw216', o: KO }));
  X.whip(tCut2, { dx: 150 });
  X.shot(KA, tCut2, t3, { label: '2 flash-forward: the ER, mouth locked open', cam: X.KC(tCut2, [[tCut2, pk.hx - 0.6 * pk.r, pk.hy + 2.0 * pk.r, zK * 0.98], [t3, pk.hx - 0.6 * pk.r, pk.hy + 1.95 * pk.r, zK * 1.05]]), people: [X.who('me', pk, [[tCut2 - 0.5, 'jaw216', KO]])] });
  // ---------- V3 + V4 "In class, the teacher puts on a two-hour movie about rocks": the teacher + TV cart + slumped class, then the TV with a 2:00:00 timer ----------
  X.whip(t3, { zoom: 0.14 });
  X.board(BX.tvRoomBoard, t3, t4, { label: '3 board: the teacher rolls in the TV, the class slumps', bg: '#F2B33D', cam: X.KC(t3, [[t3, 540, 960, 1.0], [t4, 540, 990, 1.06]], false) });
  X.board(BX.tvBoard, t4, t5, { label: '4 board: the rock movie, timer 2:00:00', bg: '#2A1E5A', o: { t: '2:00:00' }, cam: X.KC(t4, [[t4, 540, 1000, 1.0], [t5, 540, 960, 1.07]], false) });
  // ---------- V5 ORBIT "Ten minutes in, he lets out a giant yawn": the camera travels ~54 deg around him at his desk (class_orb, pivot = his head) while he stretches and yawns ----------
  const LO = 'class_orb', OR = X.orbit(LO, t5, tJ0, { yaw0: 0 }), OO = { seated: 1, at: w(3, 'giant') - 0.2 - t5, lockAt: 99 }, po = X.place(LO, 'orbHead', 'stu', 'jaw216', OO, 0.25, 1), zO = X.headZ(po, 400);
  X.whip(t5, { dx: -150 });
  X.shot(LO, t5, tJ0, { label: '5 the yawn (orbit: the camera travels around him)', so: OR.so, cam: X.KC(t5, [[t5, po.hx, po.hy + 1.5 * po.r, zO * 0.97], [tJ0, po.hx, po.hy + 1.6 * po.r, zO * 1.02]]),
    people: [{ ...X.who('me', po, [[t5, 'jaw216', OO]], { clipBelow: po.hy + 3.0 * po.r }), yawAt: OR.yawAt }] });
  // ---------- V6 "slides out of its joint and locks": the cutaway, the jaw bone slides past its bump and jams (red) ----------
  X.whip(tJ0, { zoom: 0.16 });
  X.board(BX.jawBoard, tJ0, tJ1, { label: '6 board: the jaw bone slides out of the joint and jams', bg: '#BFD8F0', cam: X.KC(tJ0, [[tJ0, 540, 960, 1.0], [tJ1, 540, 1000, 1.08]], false) });
  // ---------- V7 "locks wide open. He can't close his mouth or talk": class_b (3/4), mouth frozen, he waves his hands, tries to talk ----------
  const CB = 'class_b', CBO = { seated: 1, at: -9, lockAt: -9, wave: 1 }, pb = X.place(CB, desk(CB, 'head', 2240), 'stu', 'jaw216', CBO, 0.25, 1), zB = X.headZ(pb, 400);
  X.whip(tJ1, { dx: 150 });
  X.shot(CB, tJ1, tD0, { label: '7 mouth frozen open, hands waving, he cannot talk', cam: X.KC(tJ1, [[tJ1, pb.hx + 0.3 * pb.r, pb.hy + 140 / zB, zB * 0.97], [tD0, pb.hx + 0.25 * pb.r, pb.hy + 140 / (zB * 1.05), zB * 1.05]]),
    people: [X.who('me', pb, [[tJ1 - 0.5, 'jaw216', CBO]], { clipBelow: 2250 })], fore: [layer(CB, 'mid')] });
  // ---------- V8 "and he starts drooling": his face close, a string of drool grows and drops on the notebook ----------
  X.whip(tD0, { zoom: 0.14 });
  X.board(BX.droolBoard, tD0, tS0, { label: '8 board: the drool string drops on the notebook', bg: '#9CC4E8', cam: X.KC(tD0, [[tD0, 540, 980, 1.0], [tS0, 540, 1020, 1.06]], false) });
  // ---------- V9 "The whole class turns around and stares": class_a front, a classmate on each side turned toward him, shocked ----------
  const m1 = X.place(CA, [pt(CA, 'headL')[0], X.proj(CA, [-0.95, 0.8, -0.82])[1] - 0.4 * ppm(CA, 'headL'), ppm(CA, 'headL')], 'm1', 'calmWatch', { seated: 1, ex: 'shocked' }, 0.25, 1), m2 = X.place(CA, [pt(CA, 'headR')[0], X.proj(CA, [0.95, 0.8, -0.82])[1] - 0.4 * ppm(CA, 'headR'), ppm(CA, 'headR')], 'm2', 'calmWatch', { seated: 1, ex: 'shocked' }, 0.25, -1);
  const SO = { seated: 1, at: -9, lockAt: -9, ex: 'worried', noStretch: 1 }, ps = X.place(CA, desk(CA), 'stu', 'jaw216', SO, 0.25, 1), x9a = m1.hx - 1.6 * m1.r, x9b = m2.hx + 1.6 * m2.r, cx9 = (x9a + x9b) / 2, z9 = min(1080 / (x9b - x9a), X.headZ(ps, 330));
  const clip1 = X.proj(CA, [-0.95, 0.8, -0.82])[1] + 30, clip2 = X.proj(CA, [0.95, 0.8, -0.82])[1] + 30;
  X.whip(tS0, { dx: -150 });
  X.shot(CA, tS0, tC0, { label: '9 the whole class turns and stares', cam: X.KC(tS0, [[tS0, cx9, ps.hy + 150 / z9, z9], [tC0, cx9, ps.hy + 140 / (z9 * 1.03), z9 * 1.03]]),
    people: [{ ...X.who('m1', m1, [[tS0 - 0.9, 'calmWatch', { seated: 1, ex: 'shocked' }]], { clipBelow: clip1 }), yaw: 0.8 }, { ...X.who('m2', m2, [[tS0 - 0.9, 'calmWatch', { seated: 1, ex: 'shocked' }]], { clipBelow: clip2 }), yaw: -0.8 }, X.who('me', ps, [[tS0 - 0.5, 'jaw216', SO]], { clipBelow: clipA })], fore: [layer(CA, 'mid')] });
  // ---------- V10 "His mom drives him to the ER": car_s, mom at the wheel in profile, worried ----------
  const CS = 'car_s', qM = sit(CS, carDriver(X, CS, 'mom', 1, { steer: 0.2, ex: 'worried' })), pM = qM.p, zM = X.headZ(pM, 400);
  X.whip(tC0, { dx: 150 });
  X.shot(CS, tC0, tC1, { label: '10 mom drives him to the ER (profile at the wheel)', cam: X.KC(tC0, [[tC0, pM.hx + 0.9 * pM.r * pM.f, pM.hy + 1.5 * pM.r, zM * 0.98], [tC1, pM.hx + 0.9 * pM.r * pM.f, pM.hy + 1.45 * pM.r, zM * 1.04]]), people: [X.who('mom', pM, [[tC0 - 0.5, qM.act, qM.o]])], fore: [layer(CS, 'console')] });
  // ---------- V11 "mouth hanging open": car_p, him in the passenger seat, mouth open, belted ----------
  const CP = 'car_p', CPO = { at: -9, lockAt: -9, noStretch: 1, ex: 'worried' }, qC = sit(CP, carRider(X, CP, 'stu', -1, 'jaw216', CPO)), pC = qC.p, zC = X.headZ(pC, 400);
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
  const zT = X.headZ(pPat, 300), cxT = (pPat.hx - pPat.r + pDoc.hx + pDoc.r) / 2, cyT = (pPat.hy + pDoc.hy) / 2 + 1.0 * pPat.r;
  X.whip(tK0, { dx: 150 });
  X.shot(KC, tK0, tK1, { label: '12 the doctor pushes his jaw back in (click)', cam: X.KC(tK0, [[tK0, cxT, cyT, zT * 0.98], [tK1, cxT, cyT - 0.06 * pPat.r, zT * 1.04]]),
    people: [X.who('me', pPat, [[tK0 - 0.5, 'jaw216', PO]]), X.who('doc', pDoc, [[tK0 - 0.5, 'push216', DO]])] });
  // ---------- V13 "says no big yawns for weeks": the doctor on her stool wags her finger (clinic_b) ----------
  const KB = 'clinic_b', WO = { seated: 1, dangle: 1, ex: 'calm' }, pW = X.place(KB, 'docHip', 'doc', 'wag', WO, 0.25, -1, { by: 'hip' }), zW = X.headZ(pW, 330); (SE[KB] = SE[KB] || []).push(clinicSeat(X, { p: pW, act: 'wag', o: WO }));
  X.whip(tK1, { zoom: 0.14 });
  X.shot(KB, tK1, tN0, { label: '13 no big yawns for weeks (finger wag)', cam: X.KC(tK1, [[tK1, pW.hx + 0.5 * pW.r, pW.hy + 1.6 * pW.r, zW * 0.98], [tN0, pW.hx + 0.5 * pW.r, pW.hy + 1.55 * pW.r, zW * 1.05]]), people: [X.who('doc', pW, [[tK1 - 0.4, 'wag', WO]])] });
  // ---------- V14 + V15 "Next day, the teacher says today's movie is three hours": the room (NEXT DAY, students sit up), then the TV at 3:00:00 with a 3 HOURS stamp ----------
  X.whip(tN0, { zoom: 0.16 });
  X.board(BX.tvRoomBoard, tN0, tN1, { label: '14 board: next day, the teacher and the TV', bg: '#F2B33D', o: { next: 1 }, cam: X.KC(tN0, [[tN0, 540, 960, 1.0], [tN1, 540, 990, 1.06]], false) });
  X.board(BX.tvBoard, tN1, tCl, { label: '15 board: the TV says 3:00:00 = 3 HOURS', bg: '#2A1E5A', o: { t: '3:00:00', big: 1 }, cam: X.KC(tN1, [[tN1, 540, 1000, 1.0], [tCl, 540, 960, 1.07]], false) });
  // ---------- V16 "He clamps his mouth shut": class_b, his hand slaps over his mouth, eyes wide (the callback) ----------
  const EO = { seated: 1, at: 0.05 }, pe = X.place(CB, desk(CB, 'head', 2240), 'stu', 'clamp216', EO, 0.25, 1), ze = X.headZ(pe, 420);
  X.whip(tCl, { dx: -150 });
  X.shot(CB, tCl, END, { label: '16 he clamps his mouth shut (callback)', cam: X.KC(tCl, [[tCl, pe.hx + 0.3 * pe.r, pe.hy + 140 / ze, ze * 0.98], [END, pe.hx + 0.25 * pe.r, pe.hy + 140 / (ze * 1.05), ze * 1.05]]),
    people: [X.who('me', pe, [[tCl, 'clamp216', EO]], { clipBelow: 2250 })], fore: [layer(CB, 'mid')] });
  // ---------- plates ----------
  for (const a of ANG) regPlate(a, () => { (SE[a] || []).forEach((f) => f && f()); (seats[a] || []).forEach((f) => f()); });
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's ...") ----------
  X.caps({ em: ['yawned', 'stuck', 'jaw', 'rocks', 'yawn', 'locks', 'talk', 'drooling', 'stares', 'er', 'back', 'weeks', 'three', 'clamps'], yAt: () => 1400 });
  X.sf(tCut2 - 0.1, 'whoosh', -11); X.sf(t5 - 0.1, 'whoosh', -11); X.sf(tC0 - 0.1, 'whoosh', -11); X.sf(tN0 - 0.1, 'whoosh', -11);
  X.sf(w(3, 'giant'), 'strain', -16); X.sf(tLocks, 'lowhit', -10); X.sf(tIn + 0.02, 'pop', -8); X.sf(tN1 + 0.2, 'ding', -14); X.sf(tCl + 0.05, 'thump', -8);
  return X.done({ music: { t0: 0, t1: tCl }, beds: [[0, tCut2, 'room'], [tK0, tN0, 'ward']] });
}
