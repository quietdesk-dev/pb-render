// kit/wide/v3l249.js (W2u 12-18): s249 "What If You Did Way Too Many Push-Ups". From kit/lib/spec-skeleton.js (U1) + the proven patterns of v3l231 / v3l234 / v3l209 / v3l213.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s249-SHOTLIST.md. Real look: hero = guyA (dark skin, black curly hair) in a teal long-sleeve sweater; the SWOLLEN hero = the same
// person with wide 2.0 (arms + chest puff, same skin). Nurse nurseA, classmate guyE. Places: bedroom (bed_teen_s / _dark / bed_teen_a), ER (er2_a / er2_w / er2_c), living_orb,
// bathroom (bath_m / bath_s / bath_w), class_a + 3 boards (kit/lib/boards249.js). The push-up = a prone plank built here by IK: ankles + palms fixed ON the floor, only the body line moves.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, fitText, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, legTo, holdAt } from './people.js';
import * as B from '../lib/boards249.js';
const ANG = ['bed_teen_s', 'er2_a', 'living_orb', 'bath_m', 'bath_s', 'bed_teen_a', 'bath_w', 'er2_b', 'er2_c', 'class_a'];
const X = await S0('s249-too-many-push-ups', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.h249 = { ...REAL_CAST.guyA, kind: 'sweater', top: '#1FA89A', pants: '#2A2E5A' };   // never change skin for a gag (red flush = a glow, same skin)
CAST.h249b = { ...CAST.h249, wide: 2.4 };                                                 // the swollen arms + chest (same person, same clothes)
CAST.c249 = { ...REAL_CAST.guyE, kind: 'hoodie', top: '#F2B233', pants: '#2A2E3A' };   // the classmate (buzz cut + goatee, mustard hoodie)
// ---------- acts ----------
// the PUSH-UP: a straight body line from the ankles (fixed on the floor at FA_), angle th off the floor; palms planted under the shoulders (fixed); f = 1 faces +x
const FA_ = [-100, -5], LL = 99, TL = 74, TH0 = 0.24, TH1 = 0.40, HX = FA_[0] + (LL + TL) * cos(TH1) + 2;
const plank = (P, th, hd) => { const H = [FA_[0] + LL * cos(th), FA_[1] - LL * sin(th)]; P.rx = H[0]; P.ry = H[1]; P.lean = PI / 2 - th; P.head = hd; P.dx = 0;
  legTo(P, 'F', [FA_[0] + 2, FA_[1]]); legTo(P, 'B', [FA_[0] - 4, FA_[1]]); reach(P, 'F', [HX + 6, -3], PI / 2); reach(P, 'B', [HX - 6, -3], PI / 2); P.hF = 'open'; P.hB = 'open'; P.floor = 1; return P; };
// o.per = one rep (s); o.flop = the arms give out (face to the floor); o.up = he pushes back up, shaking
ACTIONS.push249 = (t, o = {}) => { const per = o.per || 0.8, ph = 0.5 + 0.5 * cos(2 * PI * t / per); let th = lerp(TH0, TH1, ph), hd = lerp(-0.42, -0.52, ph);
  const P = ACTIONS.calmWatch(t, {}); P.ex = 'determined'; P.mouth = 0.15 + 0.3 * (1 - ph);
  if (o.flop != null) { const k = ss((t - o.flop) / 0.22), u = o.up != null ? ss((t - o.up) / 0.7) : 0; th = lerp(th, 0.135, k); hd = lerp(hd, 0.12, k);
    if (k > 0.3) { P.ex = 'pain'; P.mouth = 0.35; } th = lerp(th, 0.34, u) + 0.012 * sin(t * 38) * u * (1 - u); hd = lerp(hd, -0.48, u); if (u > 0.3) P.ex = 'determined'; }
  return plank(P, th, hd); };
// on the couch: the front hand squeezes his skinny far arm (disappointed), then on o.pump two fist pumps at chest height (determined)
ACTIONS.squeeze249 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), S = shoulderOf(P), k = ss((t - (o.pump ?? 1.4)) / 0.35), b = max(0, sin((t - (o.pump ?? 1.4)) * 9)) * k;
  reach(P, 'F', [lerp(S[0] + 6, S[0] + 30, k), lerp(S[1] + 34, S[1] + 6 - 10 * b, k)], lerp(2.6, 3.0, k)); P.hF = k > 0.5 ? 'fist' : 'open';
  reach(P, 'B', [S[0] + 12, S[1] + 54], 0.3); P.ex = k > 0.5 ? 'determined' : 'sad'; P.head = lerp(0.18, -0.04, k) + 0.04 * sin(t * 2.4); P.mouth = 0.1 + 0.15 * k; return P; };
// standing at the mirror, sore: the front hand rubs the far shoulder, a wince
ACTIONS.sore249 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), r = 3 * sin(t * 6); reach(P, 'F', [S[0] + 16, S[1] + 30 + r], 2.3); P.hF = 'open';
  reach(P, 'B', [S[0] + 14, S[1] + 54], 0.2); P.ex = t > (o.wince ?? 0.9) ? 'pain' : 'tired'; P.head = 0.06 + 0.05 * sin(t * 2.2); P.lean += 0.03 * sin(t * 1.7); P.mouth = 0.2; return P; };
// seated on the toilet lid, SWOLLEN: the front forearm tries to bend up, trembles, stuck; wince
ACTIONS.stiff249 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), S = shoulderOf(P), k = ss((t - 0.2) / 0.6) * (0.85 + 0.15 * sin(t * 2)), tr = 1.6 * sin(t * 31) * k;
  reach(P, 'F', [S[0] + lerp(30, 44, k), S[1] + lerp(56, 34, k) + tr], lerp(0.6, 1.2, k)); P.hF = 'fist'; reach(P, 'B', [S[0] + 16, S[1] + 56], 0.3);
  P.ex = k > 0.4 ? 'pain' : 'worried'; P.head = -0.04 + 0.05 * sin(t * 2.6); P.mouth = 0.3; return P; };
// seated on the bed edge: the front hand clutches the far upper arm, rocking (pain)
ACTIONS.clutch249 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), S = shoulderOf(P); P.lean += 0.06 + 0.05 * sin(t * 4); reach(P, 'F', [S[0] + 8, S[1] + 30 + 3 * sin(t * 4)], 2.7); P.hF = 'fist';
  reach(P, 'B', [S[0] + 18, S[1] + 52], 0.4); P.ex = 'pain'; P.head = 0.12 + 0.06 * sin(t * 4); P.mouth = 0.3; return P; };
// at the mirror, swollen: eyes go from the glass of cola (down, toward +x) to the mirror, horrified; the front hand to the counter edge
ACTIONS.horror249 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - 0.5) / 0.3); reach(P, 'F', [S[0] + 30, S[1] + 50], 0.6); P.hF = 'open'; reach(P, 'B', [S[0] + 14, S[1] + 54], 0.2);
  P.head = lerp(0.22, -0.06, k) + 0.03 * sin(t * 9) * k; P.ex = k > 0.5 ? 'scared' : 'shocked'; P.mouth = 0.45; return P; };
// in an ER bed (bedHead -> bed.js draws the body, shoulders + arms ON the blanket)
ACTIONS.gasp249 = (t, o = {}) => { const P = ACTIONS.bedHead(t, o); P.mouth = 0.45 + 0.25 * sin(t * 8); P.mouthO = 1; P.head += 0.14 * sin(t * 4.2); P.lean += 0.05 * sin(t * 4.2 + 1); return P; };
ACTIONS.rest249 = (t, o) => { const P = ACTIONS.bedHead(t, o); P.head += 0.08 * sin(t * 1.9); P.lean += 0.03 * sin(t * 1.9 + 0.8); P.mouth = o.grin ? 0.3 + 0.1 * sin(t * 3) : 0.08; return P; };
// the nurse, standing straight: the front hand up at the IV bag (o.tgt rig coords), a small squeeze
ACTIONS.iv249 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), T = [S[0] + 40, S[1] + 26], sq = 2 * sin(t * 5); reach(P, 'F', [T[0], T[1] + sq], 1.2); P.hF = 'fist';
  reach(P, 'B', [S[0] + 16, S[1] + 54], 0.2); P.ex = 'focus'; P.head = -0.1 + 0.04 * sin(t * 1.6); P.mouth = 0.08; return P; };
// the classmate at his desk: both hands hold the phone up at chest height (screen to us), wowed
ACTIONS.wow249 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }), S = shoulderOf(P), b = 2 * sin(t * 3); reach(P, 'F', [S[0] + 34, S[1] + 26 + b], 1.4); reach(P, 'B', [S[0] + 22, S[1] + 30 + b], 1.4);
  P.hF = 'fist'; P.hB = 'fist'; P.ex = t > (o.at ?? 0.5) ? 'grin' : 'shocked'; P.mouth = t > (o.at ?? 0.5) ? 0.35 : 0.55; P.head = 0.04 * sin(t * 2.5); P.lean -= 0.04; return P; };

export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const body = (p, act, o) => { const a = X.jointAt(p, act, 0, o, 'AB'), h = X.jointAt(p, act, 0, o, 'Hd'), x0 = min(a[0], h[0]) - (p.f < 0 ? 2.4 : 1.15) * p.r, x1 = max(a[0], h[0]) + (p.f > 0 ? 1.6 : 1.15) * p.r; return { cx: (x0 + x1) / 2, z: 1080 / ((x1 - x0) * 1.06), fy: p.y }; };
  const basket = (p) => (g) => { const k = p.sc, bx = p.x - 98 * k * p.f, by = p.y + 2 * k, W = 64 * k, H = 44 * k; g.save(); g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(bx, by, 0.6 * W, 0.08 * W, 0, 0, 7); g.fill();
    g.fillStyle = '#F0F0F4'; g.beginPath(); g.ellipse(bx - 0.18 * W, by - H, 0.3 * W, 0.16 * W, 0.2, 0, 7); g.fill(); g.fillStyle = '#F2C230'; g.beginPath(); g.ellipse(bx + 0.15 * W, by - H * 1.02, 0.28 * W, 0.15 * W, -0.3, 0, 7); g.fill();
    g.fillStyle = INK; g.beginPath(); g.roundRect(bx - W / 2 - 3, by - H - 3, W + 6, H + 6, 8 * k); g.fill(); g.fillStyle = '#2F7FE0'; g.beginPath(); g.roundRect(bx - W / 2, by - H, W, H, 7 * k); g.fill();
    g.fillStyle = '#1E5AB0'; for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { g.beginPath(); g.roundRect(bx - W / 2 + (0.08 + i * 0.18) * W, by - H + (0.25 + j * 0.35) * H, 0.1 * W, 0.2 * H, 2 * k); g.fill(); } g.restore(); };
  const flush = (p, act, o, t0, a) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'); glow(g, h[0], h[1], 1.15 * p.r, 'rgba(255,40,40,0.9)', a(t) * (0.8 + 0.2 * sin(t * 9))); };
  const armGlow = (p, act, o, t0, a) => (g, tl, v, t) => { for (const n of ['EF', 'EB']) { const e = X.jointAt(p, act, t - t0, o, n); glow(g, e[0], e[1], 1.0 * p.r, 'rgba(255,60,50,0.9)', a(t) * (0.75 + 0.25 * sin(t * 7))); } };
  // ---- word times (cloud take, exact) ----
  const tAlm = w(1, 'almost') - 0.05, tL2 = w(2, "He's") - 0.05, tPump = w(2, 'big'), tIn3 = w(3, 'bedroom') - 0.05, tFace = w(3, 'face'), tHits = w(3, 'hits'), tAgain = w(3, 'the') - 0.05;
  const tL4 = w(4, 'The') - 0.05, tSwell = w(4, 'swell') - 0.05, tL5 = w(5, 'inside') - 0.05, tLeak = w(5, 'leaking') - 0.05, tL6 = w(6, 'When') - 0.05, tPees = w(6, 'pees'), tLike = w(6, 'like') - 0.05;
  const tJunk = w(7, 'junk') - 0.05, tHosp = w(8, 'hospital') - 0.05, tFor = w(8, 'for') - 0.05, tL9 = w(9, 'From') - 0.05, tSelfie = w(9, 'selfie'), tGag = w(9, 'Everyone') - 0.05;
  // ---------- V1 FRAME 0: push-ups on the bedroom rug, fast, red face (bed_teen_s, side view, legs leave by the left edge) ----------
  const BS = 'bed_teen_s', HIPM = (-FA_[1] + LL * sin(TH1)) * 0.25 / 62, SPOT = [-0.36, HIPM, -0.9], P1 = { per: 0.62 }, p1 = X.place(BS, SPOT, 'h249', 'push249', P1, 0.25, 1, { by: 'hip' }), b1 = body(p1, 'push249', P1);
  X.shot(BS, 0, tAlm, { label: '1 push-ups on the bedroom rug, red face', cam: X.KC(0, [[0, b1.cx, b1.fy - 1.4 * p1.r, b1.z * 0.98], [tAlm, b1.cx + 0.15 * p1.r, b1.fy - 1.4 * p1.r, b1.z * 1.02]]),
    people: [{ ...X.who('me', p1, [[0, 'push249', P1]]), yaw: 0.9 }], fore: [flush(p1, 'push249', P1, 0, () => 0.4), basket(p1)] });
  // ---------- V2 almost died: flash-forward, gasping in the ER bed, the monitor flashing red (er2_a) ----------
  const EA = 'er2_a', GB = { exAt: [[0, 'scared']] }, pA = X.place(EA, 'head', 'h249', 'gasp249', GB, 0.25, 1), zA = X.headZ(pA, 380), mon = pt(EA, 'monitor');
  X.whip(tAlm, { dx: 150 });
  X.shot(EA, tAlm, tL2, { label: '2 almost died: gasping in the ER', cam: X.KC(tAlm, [[tAlm, pA.hx + 0.5 * pA.r, pA.hy + 0.3 * pA.r, zA * 0.97], [tL2, pA.hx + 0.45 * pA.r, pA.hy + 0.25 * pA.r, zA * 1.06]]),
    people: [{ ...X.who('me', pA, [[tAlm - 1, 'gasp249', GB]], { clipBelow: pA.hy + pA.r * 0.95 }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V3 ORBIT: on the couch, squeezes his skinny arm, then fist pumps on 'big arms' (living_orb, ~56 deg) ----------
  const LO = 'living_orb', OR = X.orbit(LO, tL2, tIn3, { yaw0: 0.15 }), Q3 = { pump: tPump - tL2 }, q3 = seated(LO, 'couchHip2', 'h249', 'squeeze249', Q3), p3 = q3.p, z3 = X.headZ(p3, 400);
  X.whip(tL2, { dx: -150 });
  X.shot(LO, tL2, tIn3, { label: '3 orbit: skinny arm, then a fist pump', so: OR.so, cam: X.KC(tL2, [[tL2, p3.hx + 0.3 * p3.r, p3.hy + 1.6 * p3.r, z3 * 0.96], [tIn3, p3.hx + 0.4 * p3.r, p3.hy + 1.7 * p3.r, z3 * 1.02]]),
    people: [{ ...X.who('me', p3, [[tL2, 'squeeze249', q3.o]], { clipBelow: p3.hy + 3.2 * p3.r }), yawAt: OR.yawAt }] });
  // ---------- V4 bedroom at night: the whole body (wide <= 1.4 s), push in; the arms give out, face on the rug on 'hits', then up again (bed_teen_s_dark) ----------
  const BD = 'bed_teen_s', t4 = tIn3, P4 = { per: 0.85, flop: tHits - 0.22 - tIn3, up: tHits + 0.45 - tIn3 }, p4 = X.place(BD, [-0.12, HIPM, -0.95], 'h249', 'push249', P4, 0.25, -1, { by: 'hip' }), b4 = body(p4, 'push249', P4);
  X.whip(tIn3, { dx: 150 });
  X.shot(BD, tIn3, tAgain, { label: '4 bedroom push-ups: wide, then the face hits the rug', cam: X.KC(tIn3, [[tIn3, b4.cx, b4.fy - 1.4 * p4.r, b4.z * 0.98], [tAgain, b4.cx - 0.15 * p4.r, b4.fy - 1.3 * p4.r, b4.z * 1.03]]),
    people: [{ ...X.who('me', p4, [[t4, 'push249', P4]]), yaw: 0.9 }], fore: [flush(p4, 'push249', P4, t4, (t) => 0.3 + 0.3 * ss((t - tFace) / 0.3)), basket(p4)] });
  X.shake(tHits + 0.02, 9, 0.3);
  // ---------- V5 [board] again and again: the tally, the clock whirls night -> dawn ----------
  X.whip(tAgain, { zoom: 0.16 });
  X.board(B.tallyBoard, tAgain, tL4, { label: '5 board: tally marks, the clock whirls', bg: '#3A3A8A', cam: X.KC(tAgain, [[tAgain, 540, 1000, 1.0], [tL4, 540, 1040, 1.07]], false) });
  // ---------- V6 the next day: at the mirror, sore (bath_m, mirror POV) ----------
  const BM = 'bath_m', S6 = { wince: 0.8 }, p6 = standOn(X, BM, 'mir', 'h249', 'sore249', S6, 1), z6 = X.headZ(p6, 420);
  X.whip(tL4, { dx: -150 });
  X.shot(BM, tL4, tSwell, { label: '6 next day: sore at the mirror', cam: X.KC(tL4, [[tL4, p6.hx, p6.hy + 1.5 * p6.r, z6 * 0.97], [tSwell, p6.hx, p6.hy + 1.45 * p6.r, z6 * 1.05]]),
    people: [X.who('me', p6, [[tL4, 'sore249', S6]])], fore: [layer(BM, 'vanity')] });
  // ---------- V7 swell up hard and tight: SWOLLEN on the toilet lid, the arm can't bend (bath_s, 68 deg from the mirror) ----------
  const BT = 'bath_s', q7 = seated(BT, 'loHip', 'h249b', 'stiff249', {}, -1), SO = q7.o, p7 = q7.p, z7 = X.headZ(p7, 400);
  X.whip(tSwell, { dx: 150 });
  X.shot(BT, tSwell, tL5, { label: '7 swollen arms + chest, the arm will not bend', cam: X.KC(tSwell, [[tSwell, p7.hx - 0.3 * p7.r, p7.hy + 1.4 * p7.r, z7 * 0.96], [tL5, p7.hx - 0.3 * p7.r, p7.hy + 1.35 * p7.r, z7 * 1.04]]),
    people: [X.who('me', p7, [[tSwell, 'stiff249', SO]])], fore: [armGlow(p7, 'stiff249', SO, tSwell, (t) => 0.35 * ss((t - tSwell - 0.2) / 0.5))] });
  // ---------- V8 [board] inside: the fibers snap, brown specks spill ----------
  X.whip(tL5, { zoom: 0.16 });
  X.board(B.muscleBoard, tL5, tLeak, { label: '8 board: muscle fibers break apart', bg: '#5A1420', cam: X.KC(tL5, [[tL5, 540, 960, 1.0], [tLeak, 540, 990, 1.07]], false) });
  // ---------- V9 leaking into his blood: on the bed edge, clutching the arm, a red pulse runs up it (bed_teen_a, toy chest = mid) ----------
  const BA = 'bed_teen_a', q9 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'h249b', 'clutch249', {}, 1), CO = q9.o, p9 = q9.p, z9 = X.headZ(p9, 400);
  X.whip(tLeak, { dx: -150 });
  X.shot(BA, tLeak, tL6, { label: '9 clutching the arm, a red pulse', cam: X.KC(tLeak, [[tLeak, p9.hx + 0.3 * p9.r, p9.hy + 1.3 * p9.r, z9 * 0.97], [tL6, p9.hx + 0.3 * p9.r, p9.hy + 1.25 * p9.r, z9 * 1.04]]),
    people: [X.who('me', p9, [[tLeak, 'clutch249', CO]])], fore: [layer(BA, 'mid'), armGlow(p9, 'clutch249', CO, tLeak, (t) => 0.3 + 0.25 * max(0, sin((t - tLeak) * 6)))] });
  // ---------- V10 the toilet bowl only (no person): the water turns dark brown on 'pees' (bath_w insert) ----------
  const BW = 'bath_w', lid = pt(BW, 'lid'), lK = ppm(BW, 'lid') / 1000, zB = min(2.6, 1080 / (0.7 * ppm(BW, 'lid')));
  const bowl = (g, tl, v, t) => { const k = ss((t - tPees) / 0.6), cx = lid[0] + 0.02 * ppm(BW, 'lid'), cy = lid[1] - 0.03 * ppm(BW, 'lid'), rx = 0.075 * ppm(BW, 'lid'), ry = 0.032 * ppm(BW, 'lid');
    g.save(); g.fillStyle = '#F4F6FA'; g.beginPath(); g.ellipse(cx, cy, 1.35 * rx, 1.4 * ry, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 2 * lK; g.stroke(); g.fillStyle = `rgb(${lerp(190, 92, k)},${lerp(230, 46, k)},${lerp(245, 18, k)})`; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3 * lK; for (let i = 0; i < 2; i++) { const q = ((t * 0.9 + i / 2) % 1); g.beginPath(); g.ellipse(cx, cy, rx * q, ry * q, 0, 0, 7); g.stroke(); } g.restore(); };
  X.whip(tL6, { dx: 150 });
  X.shot(BW, tL6, tLike, { label: '10 the toilet bowl turns dark brown', cam: X.KC(tL6, [[tL6, lid[0], lid[1] - 0.05 * ppm(BW, 'lid'), zB * 0.95], [tLike, lid[0], lid[1] - 0.05 * ppm(BW, 'lid'), zB * 1.06]]), fore: [bowl] });
  X.key(tL6, tLike, 'bowl', () => [lid[0] - 0.15 * ppm(BW, 'lid'), lid[1] - 0.1 * ppm(BW, 'lid'), lid[0] + 0.17 * ppm(BW, 'lid'), lid[1] + 0.03 * ppm(BW, 'lid')]);
  // ---------- V11 like cola: a glass of cola on the counter, he stares from it to the mirror, horrified (bath_m, swollen) ----------
  const H11 = {}, p11 = standOn(X, BM, 'mir', 'h249b', 'horror249', H11, 1), z11 = X.headZ(p11, 400), cnt = pt(BM, 'counter'), gW = 1.0 * p11.r, gX = p11.hx + 1.9 * p11.r;
  const glass = (g, tl, v, t) => B.colaGlass(g, gX, cnt[1], gW, t);
  X.whip(tLike, { dx: -150 });
  X.shot(BM, tLike, tJunk, { label: '11 a glass of cola: same color', cam: X.KC(tLike, [[tLike, p11.hx + 0.9 * p11.r, p11.hy + 1.5 * p11.r, z11 * 0.96], [tJunk, p11.hx + 0.9 * p11.r, p11.hy + 1.45 * p11.r, z11 * 1.03]]),
    people: [X.who('me', p11, [[tLike, 'horror249', H11]])], fore: [layer(BM, 'vanity'), glass] });
  X.key(tLike, tJunk, 'glass', () => [gX - 0.6 * gW, cnt[1] - 1.75 * gW, gX + 0.6 * gW, cnt[1]]);
  // ---------- V12 [board] the kidneys clog ----------
  X.whip(tJunk, { zoom: 0.16 });
  X.board(B.kidneyBoard, tJunk, tHosp, { label: '12 board: kidney filters clog', bg: '#F2A0B0', cam: X.KC(tJunk, [[tJunk, 540, 960, 1.0], [tHosp, 540, 990, 1.07]], false) });
  // ---------- V13 the hospital: the nurse (standing straight) at the IV bag, he lies in bed (er2_w two-shot) ----------
  const EW = 'er2_b', RB = { exAt: [[0, 'tired']] }, pW = X.place(EW, 'head', 'h249b', 'rest249', RB, 0.25, 1), iv = pt(EW, 'iv'), ivB = pt(EW, 'iv');
  const zW = X.headZ(pW, 380), cxW13 = pW.hx + 0.3 * pW.r, cyW13 = pW.hy + 0.9 * pW.r;
  const tube = (g, tl, v, t) => { const r = pW.r, e = [pW.hx + 1.0 * r, pW.hy + 2.25 * r]; g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(40,60,80,0.8)'; g.lineWidth = 0.16 * r; g.beginPath(); g.moveTo(pW.hx + 4.2 * r, pW.hy - 7 * r); g.bezierCurveTo(pW.hx + 3.4 * r, pW.hy - 1 * r, pW.hx + 2.4 * r, pW.hy + 2.4 * r, e[0], e[1]); g.stroke();
    g.strokeStyle = 'rgba(200,235,255,0.95)'; g.lineWidth = 0.09 * r; g.stroke(); const q = (t * 0.8) % 1; g.fillStyle = 'rgba(120,200,255,0.95)'; g.beginPath(); g.arc(lerp(pW.hx + 3.6 * r, e[0], q), lerp(pW.hy - 2 * r, e[1], q), 0.07 * r, 0, 7); g.fill();
    g.fillStyle = '#F4F2EC'; g.strokeStyle = INK; g.lineWidth = 0.04 * r; g.beginPath(); g.roundRect(e[0] - 0.22 * r, e[1] - 0.12 * r, 0.44 * r, 0.24 * r, 0.05 * r); g.fill(); g.stroke(); g.restore(); };
  X.whip(tHosp, { dx: 150 });
  X.shot(EW, tHosp, tFor, { label: '13 the ER: in bed, the IV bag of fluids beside him', cam: X.KC(tHosp, [[tHosp, cxW13, cyW13, zW * 0.97], [tFor, cxW13, cyW13 - 10, zW * 1.03]]),
    people: [{ ...X.who('me', pW, [[tHosp - 1, 'rest249', RB]], { clipBelow: pW.hy + pW.r * 0.95 }), front: true }], fore: [layer(EW, 'mid')] });
  X.tops(tHosp, tFor, [tube]);
  // ---------- V14 for days: the IV bag insert, drips falling, the light cycles day / night (er2_a) ----------
  const ivA = pt(EA, 'iv'), kA = ppm(EA, 'iv'), zI = min(1.7, 1080 / (0.75 * kA));
  const drips = (g, tl, v, t) => { const cyc = 0.5 + 0.5 * sin((t - tFor) * 5.5), c = X.camNow(t), hw = 540 / c.z, hh = 960 / c.z, m = kA / 100, lv = 1 - 0.5 * ss((t - tFor) / 1.5), bx = ivA[0], by = ivA[1] - 6 * m;
    g.save(); g.globalAlpha = 0.4 * cyc; g.fillStyle = '#101848'; g.fillRect(c.x - hw, c.y - hh, 2 * hw, 2 * hh); g.restore(); glow(g, c.x - 0.6 * hw, c.y - 0.6 * hh, 1.2 * hw, 'rgba(255,215,130,0.9)', 0.45 * (1 - cyc));
    g.save(); g.strokeStyle = '#8A93A6'; g.lineWidth = 1.2 * m; g.beginPath(); g.moveTo(bx, by - 6 * m); g.lineTo(bx, by); g.stroke(); g.fillStyle = INK; g.beginPath(); g.roundRect(bx - 9.6 * m, by - 0.6 * m, 19.2 * m, 27 * m, 3.5 * m); g.fill();
    g.fillStyle = 'rgba(235,248,255,0.97)'; g.beginPath(); g.roundRect(bx - 9 * m, by, 18 * m, 26 * m, 3 * m); g.fill(); g.fillStyle = 'rgba(140,205,250,0.95)'; g.beginPath(); g.roundRect(bx - 8.2 * m, by + 26 * m - 24 * lv * m, 16.4 * m, 24 * lv * m - 0.8 * m, 2.5 * m); g.fill();
    g.fillStyle = INK; g.fillRect(bx - 1.6 * m, by + 26 * m, 3.2 * m, 3 * m); g.fillStyle = 'rgba(220,240,255,0.95)'; g.beginPath(); g.roundRect(bx - 2.2 * m, by + 29 * m, 4.4 * m, 9 * m, 1.5 * m); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.5 * m; g.stroke();
    g.strokeStyle = 'rgba(200,230,255,0.95)'; g.lineWidth = 1 * m; g.beginPath(); g.moveTo(bx, by + 38 * m); g.lineTo(bx + 2 * m, by + 70 * m); g.stroke();
    for (let i = 0; i < 2; i++) { const q = (t * 1.8 + i / 2) % 1; g.fillStyle = 'rgba(90,170,255,0.95)'; g.beginPath(); g.ellipse(bx, by + 30 * m + q * 6 * m, 0.9 * m, 1.3 * m, 0, 0, 7); g.fill(); } g.restore(); };
  X.whip(tFor, { dx: -150 });
  X.shot(EA, tFor, tL9, { label: '14 the IV drips for days (day / night)', cam: X.KC(tFor, [[tFor, ivA[0], ivA[1] + 0.2 * kA, zI * 0.95], [tL9, ivA[0], ivA[1] + 0.18 * kA, zI * 1.05]]), fore: [drips] });
  X.key(tFor, tL9, 'ivbag', () => [ivA[0] - 0.1 * kA, ivA[1] - 0.12 * kA, ivA[0] + 0.1 * kA, ivA[1] + 0.34 * kA]);
  // ---------- V15 the selfie: er2_c as the phone's front camera (UI frame), he grins; flash + POSTED on 'selfie' ----------
  const EC = 'er2_c', SB = { exAt: [[0, 'happy'], [0.6, 'grin']], grin: 1 }, pC = X.place(EC, 'head', 'h249b', 'rest249', SB, 0.25, 1), zC = X.headZ(pC, 400);
  const ui = (g, tl, v, t) => { const c = X.camNow(t), hw = 540 / c.z, hh = 960 / c.z, x0 = c.x - hw, y0 = c.y - hh, s = 1 / c.z;
    g.save(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 6 * s; g.beginPath(); g.roundRect(x0 + 40 * s, y0 + 200 * s, 1000 * s, 1340 * s, 40 * s); g.stroke();
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(x0, y0 + 1600 * s, 2 * hw, 320 * s); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(c.x, y0 + 1700 * s, 70 * s, 0, 7); g.fill();
    g.strokeStyle = INK; g.lineWidth = 6 * s; g.beginPath(); g.arc(c.x, y0 + 1700 * s, 58 * s, 0, 7); g.stroke();
    const fl = 1 - ss((t - tSelfie) / 0.35); if (t > tSelfie && fl > 0) { g.fillStyle = `rgba(255,255,255,${0.85 * fl})`; g.fillRect(x0, y0, 2 * hw, 2 * hh); }
    const pk = ss((t - tSelfie - 0.25) / 0.25); if (pk > 0) { g.save(); g.translate(c.x, y0 + 330 * s); g.scale(pk * s, pk * s); g.fillStyle = INK; g.beginPath(); g.roundRect(-230, -62, 460, 124, 62); g.fill(); g.fillStyle = '#3AD86A'; g.beginPath(); g.roundRect(-220, -52, 440, 104, 52); g.fill();
      g.fillStyle = '#FFFFFF'; fitText(g, 'POSTED!', 0, 0, 380, 80); g.restore(); }
    g.restore(); };
  X.whip(tL9, { dx: 150 });
  X.shot(EC, tL9, tGag, { label: '15 the selfie (phone camera), POSTED', cam: X.KC(tL9, [[tL9, pC.hx + 0.3 * pC.r, pC.hy + 0.5 * pC.r, zC * 0.97], [tGag, pC.hx + 0.3 * pC.r, pC.hy + 0.45 * pC.r, zC * 1.05]]),
    people: [{ ...X.who('me', pC, [[tL9 - 1, 'rest249', SB]], { clipBelow: pC.hy + pC.r * 0.95 }), front: true, lookCam: true }], fore: [layer(EC, 'blanket'), layer(EC, 'rails')] });
  X.tops(tL9, tGag, [ui]);
  // ---------- V16 THE GAG (hard cut, music stops): class, a classmate holds his phone up: the selfie with HUGE arms, wowed; the comments pop (class_a) ----------
  const CA = 'class_a', WO = { seated: 1, at: 0.6 }, pk = ppm(CA, 'head'), dY = pt(CA, 'deskTop')[1], pG = X.place(CA, [pt(CA, 'head')[0] - 0.12 * pk, dY - 0.4 * pk, pk], 'c249', 'wow249', WO, 0.25, 1), zG = X.headZ(pG, 330);
  const phW = 1.5 * pG.r, phAt = (t) => { const a = X.jointAt(pG, 'wow249', t - tGag, WO, 'CF'), b = X.jointAt(pG, 'wow249', t - tGag, WO, 'CB'); return [(a[0] + b[0]) / 2 + 0.35 * pG.r, (a[1] + b[1]) / 2 - 0.15 * phW]; };
  const phone = (g, tl, v, t) => { const c = phAt(t); B.phoneShow(g, c[0], c[1], phW, t - tGag); };
  const bubbles = (g, tl, v, t) => { const L = [['BRO HAS BEEN LIFTING', -0.9, -3.3, 0.25], ['HUGE!!', 2.2, -2.6, 0.7], ['TEACH ME', -1.2, -1.9, 1.1]];
    for (const [txt, dx, dy, at] of L) { const k = ss((t - tGag - at) / 0.2); if (k <= 0) continue; const x = pG.hx + dx * pG.r, y = pG.hy + dy * pG.r, bw = (txt.length * 0.17 + 0.6) * pG.r, bh = 0.62 * pG.r;
      g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = INK; g.beginPath(); g.roundRect(-bw / 2 - 5, -bh / 2 - 5, bw + 10, bh + 10, bh / 2); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2); g.fill();
      fitText(g, txt, 0, 0, bw * 0.86, bh * 0.62, { col: INK }); g.restore(); } };
  X.shot(CA, tGag, END, { label: '16 gag: everyone thinks his arms got huge', cam: X.KC(tGag, [[tGag, pG.hx + 0.2 * pG.r, pG.hy + 0.2 * pG.r, zG * 0.98], [END, pG.hx + 0.2 * pG.r, pG.hy + 0.1 * pG.r, zG * 1.06]]),
    people: [X.who('pal', pG, [[tGag, 'wow249', WO]], { clipBelow: dY + 30 })], fore: [layer(CA, 'mid'), phone, bubbles] });
  X.key(tGag, END, 'phone', (t) => { const c = phAt(t); return [c[0] - 0.5 * phW, c[1] - 0.95 * phW, c[0] + 0.5 * phW, c[1] + 0.95 * phW]; });
  // ---------- plates: living details + seats ----------
  regPlate(EA, (g, tl, v, so, t) => glow(g, mon[0], mon[1], 240, 'rgba(255,60,60,0.85)', 0.35 + 0.3 * max(0, sin(t * 9))));
  for (const a of [LO, BS, BM, BT, BA, BW, EW, EC, CA]) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound ----------
  X.caps({ em: ['push-ups,', 'died.', 'never', 'big', 'arms', 'summer.', 'bedroom,', 'face', 'floor,', 'again.', 'swell', 'hard', 'tight.', 'muscles', 'breaking', 'blood.', 'pees,', 'brown,', 'cola.', 'kidneys.', 'hospital,', 'fluids', 'days', 'selfie.', 'huge.'], yAt: () => 1400 });
  X.sf(tAlm - 0.1, 'whoosh', -12); X.sf(tAlm + 0.2, 'heartbeat', -14); X.sf(tHits, 'stamp', -12); X.sf(tAgain + 0.2, 'tick', -16); X.sf(tL5 - 0.1, 'whoosh', -12);
  X.sf(tHosp - 0.1, 'whoosh', -12); X.sf(tSelfie, 'pop', -14); X.sf(tGag, 'lowhit', -8);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, tAlm, 'room']] });
}
