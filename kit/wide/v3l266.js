// kit/wide/v3l266.js (W4b 12-18): s266 "What If You Spilled Super Hot Coffee". From kit/lib/spec-skeleton.js (U1) + v3l251 (car rider/driver), v3l238 (tracked walk),
// v3l264 (diner cover). Shot list: Videos\Powerbound\shorts-v3\READY-1218\s266-SHOTLIST.md (W3m plan, re-cut by W4b for the 12-18 creator notes: no same pose back to back).
// Real look: hero = girlC (s3 skin, black bob) in a sky tee (bare forearms), a teen (s 0.9); mom = girlA face with the hero's s3 skin + black hair, long hair, adult size (s 1.02);
// doctor docB; server guyC (apron look); jogger guyB. Places: car, clinic, street, diner + 3 boards (kit/lib/boards266.js). No board in 0-3 s, never 2 boards in a row.
// Burns stay cartoon: a red flush on the SAME skin + steam, then a white patch. Props never float: every prop is in a hand or on a surface.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, mouthOf } from './people.js';
import * as B from '../lib/boards266.js';
const ANG = ['car_p', 'clinic_d', 'street_c', 'diner2_a', 'car_w', 'car_s', 'car_ps', 'diner_b', 'street_w', 'street_b', 'clinic_w', 'clinic_b', 'clinic_a', 'car_d'];
const X = await S0('s266-spilled-hot-coffee', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.girlC, kind: 'tee', top: '#3FA8E8', pants: '#2F3A5A', s: 0.9 };                                   // never change skin for a gag
CAST.mom = { ...REAL_CAST.girlA, skin: REAL_CAST.girlC.skin, hairCol: REAL_CAST.girlC.hairCol, hair: 'bun', glasses: '#5A3A2A', blush: 0, kind: 'sweater', top: '#2E9E8A', pants: '#3A3F5A', s: 1.02 };   // family: same skin + hair colour; adult size
CAST.doc = { ...REAL_CAST.docB };
CAST.server = { ...REAL_CAST.guyC, kind: 'polo', top: '#E8503A', pants: '#2A2E3A' };
CAST.jog = { ...REAL_CAST.guyB, kind: 'tee', top: '#E83A3A', pants: '#2A2E5A' };
// ---------- acts (arms from the shoulder; nothing near the eyes) ----------
const lowB = (P, dx = 14) => { const S = shoulderOf(P); reach(P, 'B', [S[0] + dx, S[1] + 56], 0.2); };
// spill266 {tip, bump}: the cup in the front fist at chest height; on o.bump a jolt, on o.tip she flinches (lean back, gasp) while the cup tips onto her forearm
ACTIONS.spill266 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), tip = ss((t - (o.tip ?? 0.15)) / 0.25), bump = o.bump != null ? max(0, sin(PI * cl((t - o.bump) / 0.35))) : 0;
  reach(P, 'F', [S[0] + 30, S[1] + (o.hi ?? 36) - 5 * bump], 0.6); P.hF = 'fist';
  reach(P, 'B', [S[0] + lerp(14, 22, tip), S[1] + lerp(56, 50, tip)], 0.2); P.hB = 'open';
  P.lean -= 0.07 * tip + 0.05 * bump; P.head += -0.05 * tip + 0.03 * sin(t * 10) * tip + 0.06 * bump; P.ex = tip > 0.4 ? 'pain' : (bump > 0.3 ? 'shocked' : (o.ex || 'happy')); P.mouth = tip > 0.4 ? 0.6 : 0.1; P.mouthO = tip > 0.4 ? 1 : 0; return P; };
// armUp266 {happy, look}: the front forearm raised in front of her chest, she looks down at it (scared / puzzled / relieved), the back hand low
ACTIONS.armUp266 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss((t - (o.at ?? 0)) / 0.3);
  reach(P, 'F', [S[0] + 30, S[1] + lerp(30, 20, k) + 1.5 * sin(t * 3)], 0.15 + 0.15 * sin(t * 2.2) * (o.turn || 0)); P.hF = 'open'; lowB(P);
  P.head += 0.12 + 0.03 * sin(t * 2.5); P.ex = o.ex || (o.happy ? 'happy' : 'worried'); P.mouth = o.happy ? 0.3 : 0.15; P.mouthO = o.happy ? 0 : 1; return P; };
// walk266: the walk legs (Mixamo) + a relaxed arm swing, cheerful
ACTIONS.walk266 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), W = ACTIONS.walk(t, { rate: o.rate || 0.45 }); P.lF = W.lF; P.lB = W.lB; P.rx = W.rx; P.ry = W.ry; P.dx = W.dx;
  const S = shoulderOf(P), sw = sin(t * 2 * PI * 0.9); reach(P, 'F', [S[0] + 12 + 10 * sw, S[1] + 56], 0.2); reach(P, 'B', [S[0] + 12 - 10 * sw, S[1] + 56], 0.2); P.hF = P.hB = 'open';
  P.head = 0.03 * sin(t * 6); P.ex = 'happy'; P.mouth = 0.25; return P; };
// grab266 {at, rest}: standing behind the diner table, her hand on the cup (on the table) lifts it to her chest on o.at; a happy smile
ACTIONS.grab266 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.at ?? 0.2)) / 0.35);
  const M0 = mouthOf(P), b = max(0, sin(PI * cl((t - (o.blow ?? 1)) / 0.9))), T0 = [S[0] + lerp(16, 30, k), S[1] + lerp(56, 30, k)];
  reach(P, 'F', [lerp(T0[0], M0[0] + 10, b), lerp(T0[1], M0[1] + 20, b)], lerp(0.2, 0.6, k)); P.hF = 'fist'; lowB(P);
  P.head = 0.06 * (1 - k) + 0.05 * sin(t * 4) + 0.06 * b; P.lean += 0.03 * sin(t * 4); P.mouthO = b > 0.3 ? 1 : 0; P.ex = 'happy'; P.mouth = 0.3; return P; };
// hold266: seated, the cup held at her chest, chatting happily
ACTIONS.hold266 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); reach(P, 'F', [S[0] + 30, S[1] + 38 + 4 * sin(t * 5)], 0.6); P.hF = 'fist'; lowB(P);
  P.head = 0.08 * sin(t * 5); P.lean += 0.04 * sin(t * 5 + 1); P.ex = 'happy'; P.mouth = 0.2 + 0.15 * max(0, sin(t * 7)); return P; };
// pour266: the server holds the pot at chest height and tips it (the spec draws the pot + the stream into the cup on the table)
ACTIONS.pour266 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P); reach(P, 'F', [S[0] + 36, S[1] + 46], 0.4); P.hF = 'fist'; lowB(P);
  P.head = 0.16 + 0.02 * sin(t * 3); P.lean += 0.06; P.ex = 'focus'; P.mouth = 0; return P; };
// door266: mom by the parked car, the front arm reaches for the passenger door, leaning in, worried
ACTIONS.door266 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.4); reach(P, 'F', [S[0] + lerp(24, 44, k), S[1] + lerp(50, 40, k)], 0.3); P.hF = 'open'; lowB(P);
  P.lean += 0.08 * k; P.head = 0.05 + 0.03 * sin(t * 5); P.ex = 'worried'; P.mouth = 0.35; P.mouthO = 1; return P; };
// docNo266: the seated doctor shakes her head, an open palm at chest height wags side to side
ACTIONS.docNo266 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), wag = sin(max(0, t - 0.3) * 2 * PI * 1.6); reach(P, 'F', [S[0] + 22 + 5 * wag, S[1] + 46], 0.3 + 0.15 * wag); P.hF = 'open'; lowB(P);
  P.head = 0.06 + 0.06 * wag; P.ex = 'sad'; P.mouth = 0.15; return P; };
// slump266: seated, slumped low, the head tipped back, the patched forearm on her lap, bored
ACTIONS.slump266 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); reach(P, 'F', [S[0] + 28, S[1] + 18], 0.1); P.hF = 'open'; lowB(P);
  P.lean -= 0.1; P.head = -0.1 + 0.03 * sin(t * 1.5); P.ex = 'tired'; P.mouth = 0.05; return P; };
// tense266: mom at the wheel, chin forward, eyes locked on the road
ACTIONS.tense266 = (t, o = {}) => { const P = ACTIONS.drive(t, o); P.head = 0.14 + 0.01 * sin(t * 20); P.ex = 'focus'; P.mouth = 0; return P; };

export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; return p; };
  const J = (p, act, o, t0, t, nm) => X.jointAt(p, act, t - t0, o, nm);
  const cK = (p) => 0.065 * p.r;
  // the to-go cup in the front fist (centre = the grip), tipped by rot(t)
  const cupAt = (p, act, o, t0, rot = () => 0) => (g, tl, v, t) => { const c = J(p, act, o, t0, t, 'CF'), s = cK(p); g.save(); g.translate(c[0], c[1]); g.rotate(rot(t) * p.f); g.scale(s * p.f, s); B.toGo(g); g.restore(); };
  // the spill: hot coffee from the cup lip runs down the forearm (wrist -> elbow) and drips; a red flush + steam on the SAME skin
  const spillFx = (p, act, o, t0, ton, rot) => (g, tl, v, t) => { const u = t - t0 - ton; if (u < 0) return; const a = ss(u / 0.2), r = p.r, s = cK(p), C = J(p, act, o, t0, t, 'CF'), Wr = J(p, act, o, t0, t, 'WF'), E = J(p, act, o, t0, t, 'EF'), th = rot(t) * p.f;
    const lip = [C[0] + 6 * s * sin(th) - 3 * s * p.f * cos(th), C[1] - 6 * s * cos(th) - 3 * s * p.f * sin(th)], m = [lerp(Wr[0], E[0], 0.5), lerp(Wr[1], E[1], 0.5)];
    glow(g, m[0], m[1], 0.75 * r, 'rgba(255,50,40,0.9)', 0.5 * a);
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#5A2E14'; g.globalAlpha = 0.9 * a; g.lineWidth = 0.13 * r; g.beginPath(); g.moveTo(...lip); g.lineTo(Wr[0], Wr[1] - 0.06 * r); g.lineTo(E[0], E[1] - 0.04 * r); g.stroke();
    g.strokeStyle = 'rgba(255,200,150,0.5)'; g.lineWidth = 0.04 * r; g.stroke();
    for (let i = 0; i < 3; i++) { const q = (u * 2.2 + i / 3) % 1; g.fillStyle = '#5A2E14'; g.beginPath(); g.ellipse(E[0] + 0.05 * r * p.f, E[1] + q * 0.9 * r, 0.045 * r, 0.07 * r, 0, 0, 7); g.fill(); }
    g.restore(); B.steam266(g, m[0] + 0.1 * r * p.f, m[1] - 0.15 * r, 0.32 * r, t, a); };
  const flush = (p, act, o, t0, al) => (g, tl, v, t) => { const Wr = J(p, act, o, t0, t, 'WF'), E = J(p, act, o, t0, t, 'EF'); glow(g, lerp(Wr[0], E[0], 0.5), lerp(Wr[1], E[1], 0.5), 0.7 * p.r, 'rgba(255,50,40,0.9)', al(t)); };
  // the white skin patch on the forearm (between wrist and elbow), taped edges
  const patch = (p, act, o, t0) => (g, tl, v, t) => { const Wr = J(p, act, o, t0, t, 'WF'), E = J(p, act, o, t0, t, 'EF'), r = p.r, d = Math.hypot(E[0] - Wr[0], E[1] - Wr[1]), ang = Math.atan2(E[1] - Wr[1], E[0] - Wr[0]);
    g.save(); g.translate(lerp(Wr[0], E[0], 0.5), lerp(Wr[1], E[1], 0.5)); g.rotate(ang); g.fillStyle = '#FAFAF6'; g.strokeStyle = '#9AA0A8'; g.lineWidth = 0.03 * r; g.beginPath(); g.roundRect(-0.36 * d, -0.15 * r, 0.72 * d, 0.3 * r, 0.06 * r); g.fill(); g.stroke();
    g.fillStyle = 'rgba(200,205,212,0.9)'; for (const sx of [-1, 1]) g.fillRect(sx * 0.36 * d - 0.04 * r, -0.17 * r, 0.08 * r, 0.34 * r); g.restore(); };
  const keyAt = (t0, t1, name, p, act, o, T0, nm, hw, hh) => X.key(t0, t1, name, (t) => { const c = J(p, act, o, T0, t, nm); return [c[0] - hw, c[1] - hh, c[0] + hw, c[1] + hh]; });
  // ---- word times (cloud take, exact) ----
  const t2 = w(1, 'and') - 0.05, tH = w(1, "Here's") - 0.05, t4 = w(2, 'she') - 0.05, tL3 = w(3, 'In') - 0.05, t6 = w(3, 'hits') - 0.05, t7 = w(3, 'and') - 0.05;
  const tL4 = w(4, 'Coffee') - 0.05, t9 = w(4, 'through') - 0.05, tL5 = w(5, 'Her') - 0.05, t11 = w(5, 'and') - 0.05, t12 = w(5, 'which') - 0.05;
  const tL6 = w(6, 'At') - 0.05, t14 = w(6, 'burn') - 0.15, tL7 = w(7, 'Surgeons') - 0.05, t16 = w(7, 'and') - 0.05, tGag = w(8, 'Now') - 0.05, tJog = w(8, 'a') - 0.05;
  // ---------- V1 FRAME 0: in the passenger seat the cup tips, hot coffee runs down her forearm, steam, she gasps (car_p) ----------
  const CP = 'car_p', E1 = { tip: 0.1 }, T1 = -0.3, q1 = sit(CP, carRider(X, CP, 'hero', -1, 'spill266', E1)), p1 = q1.p, z1 = X.headZ(p1, 420), rot1 = (t) => -0.95 * ss((t - T1 - E1.tip) / 0.25);
  X.shot(CP, 0, t2, { label: '1 the cup tips: coffee down her arm (frame 0)', cam: X.KC(0, [[0, p1.hx, p1.hy + 0.6 * p1.r, z1 * 0.97], [t2, p1.hx, p1.hy + 0.55 * p1.r, z1 * 1.05]]),
    people: [X.who('me', p1, [[T1, 'spill266', q1.o]])], fore: [layer(CP, 'dash'), cupAt(p1, 'spill266', q1.o, T1, rot1)] });
  X.tops(0, t2, [spillFx(p1, 'spill266', q1.o, T1, E1.tip + 0.1, rot1)]);
  keyAt(0, t2, 'cup', p1, 'spill266', q1.o, T1, 'CF', 0.35 * p1.r, 0.45 * p1.r);
  // ---------- V2 needed new skin: STANDING in the clinic, a white patch on her forearm, she stares at it, scared (clinic_d, waist-up) ----------
  const CD = 'clinic_d', A2 = { at: 0.1 }, p2 = X.place(CD, [640, 1060, ppm(CD, 'patHead')], 'hero', 'armUp266', A2, 0.25, 1), z2 = X.headZ(p2, 430);
  X.whip(t2, { dx: 150 });
  X.shot(CD, t2, tH, { label: '2 needed new skin (standing, the patch)', cam: X.KC(t2, [[t2, p2.hx + 0.4 * p2.r, p2.hy + 0.4 * p2.r, z2 * 0.97], [tH, p2.hx + 0.4 * p2.r, p2.hy + 0.35 * p2.r, z2 * 1.04]]),
    people: [X.who('me', p2, [[t2, 'armUp266', A2]])] });
  X.tops(t2, tH, [flush(p2, 'armUp266', A2, t2, () => 0.22), patch(p2, 'armUp266', A2, t2)]);
  // ---------- V3 "Here's what happened. On the way to school,": she walks along the sidewalk, tracked (street_c) ----------
  const SC = 'street_c', W3 = { rate: 0.45 }, T3 = tH - 0.4, p3 = slide(standOn(X, SC, 'walk', 'hero', 'walk266', W3, -1), 430), z3 = X.headZ(p3, 400);
  const hx3 = (t) => { const Jh = X.jointAt(p3, 'walk266', t - T3, W3, 'Hd'), d = (ACTIONS.walk266(t - T3, W3).dx || 0) * p3.f * p3.sc; return Jh[0] + d; };
  X.shot(SC, tH, t4, { label: '3 on the way to school (walking, tracked)', cam: X.KC(tH, [[tH, hx3(tH) - 0.5 * p3.r, p3.hy + 1.8 * p3.r, z3 * 0.97], [t4, hx3(t4) - 0.5 * p3.r, p3.hy + 1.7 * p3.r, z3 * 1.04, (u) => u]]),
    people: [{ ...X.who('me', p3, [[T3, 'walk266', W3]]), yaw: 0.4 }] });
  // ---------- V4 she grabs a hot coffee from the diner: standing behind the table, the cup comes up on 'grabs' (diner2_a, day covers) ----------
  const DN = 'diner2_a', tbD = pt(DN, 'tableTop')[1], hD = pt(DN, 'head'), lift = 0.8 * (pt(DN, 'chest')[1] - hD[1]);
  const p4 = X.place(DN, [hD[0] - 40, hD[1] - lift, ppm(DN, 'head')], 'hero', 'grab266', {}, 0.25, 1), z4 = X.headZ(p4, 420), sc4 = cK(p4), cy4 = p4.hy + 1.4 * p4.r;
  const G4 = { at: w(2, 'grabs') - t4 - 0.05, blow: w(2, 'coffee') - t4 - 0.1 };
  const yC4 = J(p4, 'grab266', { at: 99 }, 0, 0, 'CF')[1] + 6 * sc4, counter4 = (g) => B.counter266(g, p4.hx - 1400, p4.hx + 1400, yC4, 900);   // the pickup counter: the cup rests ON it until 'grabs'
  const steam4 = (g, tl, v, t) => { const c = J(p4, 'grab266', G4, t4, t, 'CF'), a = 1 - ss((t - t4 - G4.at) / 0.3); if (a > 0.02) B.steam266(g, c[0] + 0.1 * p4.r, c[1] - 9 * sc4, 0.3 * p4.r, t, a); };
  X.whip(t4, { dx: -150 });
  X.shot(DN, t4, tL3, { label: '4 she grabs a hot coffee (diner)', cam: X.KC(t4, [[t4, p4.hx + 0.2 * p4.r, cy4, z4 * 0.97], [tL3, p4.hx + 0.2 * p4.r, cy4 - 0.05 * p4.r, z4 * 1.02]]),
    people: [X.who('me', p4, [[t4, 'grab266', G4]], { clipBelow: yC4 - 2 })], fore: [counter4, cupAt(p4, 'grab266', G4, t4), steam4] });
  keyAt(t4, tL3, 'cup', p4, 'grab266', G4, t4, 'CF', 0.35 * p4.r, 0.45 * p4.r);
  // ---------- V5 in the car, her mom: the wide through the windshield, mom drives, she rides holding the cup (car_w <= 1.5 s, framed on her) ----------
  const CW = 'car_w', qD5 = sit(CW, carDriver(X, CW, 'mom', -1, { steer: 0.15 })), qR5 = sit(CW, carRider(X, CW, 'hero', -1, 'hold266', {})), pR5 = qR5.p, z5 = X.headZ(pR5, 240);
  X.whip(tL3, { dx: 150 });
  X.shot(CW, tL3, t6, { label: '5 in the car, her mom drives (wide)', cam: X.KC(tL3, [[tL3, 800, pR5.hy - 50 / z5, z5], [t6, 800, pR5.hy - 60 / z5, z5 * 1.04]]),
    people: [X.who('mom', qD5.p, [[tL3 - 1, qD5.act, qD5.o]]), X.who('me', pR5, [[tL3, 'hold266', qR5.o]])], fore: [layer(CW, 'dash'), cupAt(pR5, 'hold266', qR5.o, tL3)] });
  // ---------- V6 hits a bump: mom at the wheel in profile, the car jolts (car_s) ----------
  const CS = 'car_s', qD6 = sit(CS, carDriver(X, CS, 'mom', 1, { steer: 0.3, ex: 'shocked' })), pD6 = qD6.p, z6 = X.headZ(pD6, 400);
  X.shot(CS, t6, t7, { label: '6 mom hits a bump (profile)', cam: X.KC(t6, [[t6, pD6.hx + 0.9 * pD6.r * pD6.f, pD6.hy + 1.5 * pD6.r, z6 * 0.98], [t7, pD6.hx + 0.9 * pD6.r * pD6.f, pD6.hy + 1.45 * pD6.r, z6 * 1.03]]),
    people: [X.who('mom', pD6, [[t6 - 1, qD6.act, qD6.o]])], fore: [layer(CS, 'console')] });
  X.shake(w(3, 'bump'), 14, 0.45);
  // ---------- V7 and the coffee pours down her arm: the rider profile, the cup tips on 'pours' (car_ps) ----------
  const CQ = 'car_ps', E7 = { bump: 0.0, hi: 16, tip: w(3, 'pours') - t7 - 0.1 }, q7 = sit(CQ, carRider(X, CQ, 'hero', -1, 'spill266', E7)), p7 = q7.p, z7 = X.headZ(p7, 420), rot7 = (t) => -0.95 * ss((t - t7 - E7.tip) / 0.25);
  X.whip(t7, { dx: -150 });
  X.shot(CQ, t7, tL4, { label: '7 the coffee pours down her arm (profile)', cam: X.KC(t7, [[t7, p7.hx + 0.8 * p7.r * p7.f, p7.hy + 1.3 * p7.r, z7 * 0.97], [tL4, p7.hx + 0.75 * p7.r * p7.f, p7.hy + 1.25 * p7.r, z7 * 1.05]]),
    people: [X.who('me', p7, [[t7, 'spill266', q7.o]])], fore: [layer(CQ, 'console'), cupAt(p7, 'spill266', q7.o, t7, rot7)] });
  X.tops(t7, tL4, [spillFx(p7, 'spill266', q7.o, t7, E7.tip + 0.1, rot7)]);
  keyAt(t7, tL4, 'cup', p7, 'spill266', q7.o, t7, 'CF', 0.35 * p7.r, 0.45 * p7.r);
  // ---------- V8 coffee can be hot enough: the server pours a steaming stream into a to-go cup on the table (diner_b, another subject) ----------
  const DB = 'diner_b', hB = pt(DB, 'head'), liftB = 1.15 * (pt(DB, 'chest')[1] - hB[1]), p8 = X.place(DB, [hB[0], hB[1] - liftB, ppm(DB, 'head')], 'server', 'pour266', {}, 0.25, 1), z8 = X.headZ(p8, 400), s8 = 0.07 * p8.r;
  const grip8 = J(p8, 'pour266', {}, tL4, tL4 + 0.5, 'CF'), th8 = 0.5 * p8.f, spout = [grip8[0] + (10 * cos(th8) + 5 * sin(th8)) * s8 * p8.f, grip8[1] + (10 * sin(th8) * p8.f - 5 * cos(th8)) * s8], clipB = grip8[1] + 1.3 * p8.r, cup8 = [spout[0], clipB];
  const counter8 = (g) => B.counter266(g, p8.hx - 1400, p8.hx + 1400, clipB, 900);
  const pot8 = (g, tl, v, t) => { const c = J(p8, 'pour266', {}, tL4, t, 'CF'); g.save(); g.translate(c[0], c[1]); g.rotate(th8); g.scale(s8 * p8.f, s8); B.pot266(g); g.restore(); };
  const stream8 = (g, tl, v, t) => { const c = J(p8, 'pour266', {}, tL4, t, 'CF'), sp = [c[0] + spout[0] - grip8[0], c[1] + spout[1] - grip8[1]], top = cup8[1] - 8 * 1.3 * s8;
    g.save(); g.lineCap = 'round'; g.strokeStyle = '#5A2E14'; g.lineWidth = 0.09 * p8.r; g.beginPath(); g.moveTo(...sp); g.quadraticCurveTo(sp[0] + 4, (sp[1] + top) / 2, cup8[0], top); g.stroke(); g.restore();
    g.save(); g.translate(cup8[0], cup8[1] - 6 * 1.3 * s8); g.scale(1.3 * s8, 1.3 * s8); B.toGo(g); g.restore(); B.steam266(g, cup8[0], top - 0.1 * p8.r, 0.3 * p8.r, t); };
  X.whip(tL4, { dx: 150 });
  X.shot(DB, tL4, t9, { label: '8 coffee can be hot enough (the server pours)', cam: X.KC(tL4, [[tL4, p8.hx + 0.4 * p8.r * p8.f, p8.hy + 1.4 * p8.r, z8 * 0.97], [t9, p8.hx + 0.4 * p8.r * p8.f, p8.hy + 1.35 * p8.r, z8 * 1.04]]),
    people: [X.who('server', p8, [[tL4, 'pour266', {}]], { clipBelow: clipB })], fore: [counter8, stream8, pot8] });
  X.key(tL4, t9, 'cup', () => [cup8[0] - 5 * 1.3 * s8, cup8[1] - 14 * 1.3 * s8, cup8[0] + 5 * 1.3 * s8, cup8[1]]);
  // ---------- V9 [board] to burn through every layer of skin in seconds ----------
  X.whip(t9, { zoom: 0.16 });
  X.board(B.heatBoard, t9, tL5, { label: '9 board: the heat sinks through every layer', bg: '#FFB347', cam: X.KC(t9, [[t9, 540, 960, 1.0], [tL5, 540, 980, 1.05]], false) });
  // ---------- V10 her mom pulls over: the car at the curb, mom hurries to the passenger door (street_w wide <= 1.5 s) ----------
  const SW = 'street_w', p10 = slide(standOn(X, SW, 'car', 'mom', 'door266', {}, -1), -230), z10 = X.headZ(p10, 210);
  X.whip(tL5, { dx: -150 });
  X.shot(SW, tL5, t11, { label: '10 her mom pulls over (wide)', cam: X.KC(tL5, [[tL5, p10.hx - 1.2 * p10.r, p10.hy + 2.6 * p10.r, z10 * 0.98], [t11, p10.hx - 1.2 * p10.r, p10.hy + 2.6 * p10.r, z10 * 1.03]]),
    people: [X.who('mom', p10, [[tL5, 'door266', {}]])], fore: [layer(SW, 'car')] });
  // ---------- V11 and the burn goes numb: at the curb she holds up her red forearm, puzzled, no pain (street_b, waist-up) ----------
  const SB = 'street_b', A11 = { ex: 'worried', turn: 1 }, p11 = standOn(X, SB, 'curb', 'hero', 'armUp266', A11, 1), z11 = X.headZ(p11, 440);
  X.shot(SB, t11, t12, { label: '11 the burn goes numb (puzzled, red forearm)', cam: X.KC(t11, [[t11, p11.hx + 0.3 * p11.r, p11.hy + 0.3 * p11.r, z11 * 0.97], [t12, p11.hx + 0.3 * p11.r, p11.hy + 0.3 * p11.r, z11 * 1.04]]),
    people: [X.who('me', p11, [[t11, 'armUp266', A11]])] });
  X.tops(t11, t12, [flush(p11, 'armUp266', A11, t11, (t) => 0.45 + 0.1 * sin(t * 4))]);
  // ---------- V12 [board] which is a bad sign: the nerve stops sending OUCH ----------
  X.whip(t12, { zoom: 0.16 });
  X.board(B.nerveBoard, t12, tL6, { label: '12 board: the nerve goes numb', bg: '#C8406A', cam: X.KC(t12, [[t12, 540, 960, 1.0], [tL6, 540, 960, 1.04]], false) });
  // ---------- V13 at the ER: she sits on the exam table holding her arm, the doctor on the stool (clinic_w wide) ----------
  const KW = 'clinic_w', A13 = { dangle: 1, ex: 'worried' }, q13 = seated(KW, 'patHip', 'hero', 'armUp266', A13, 1), qd13 = seated(KW, 'docHip', 'doc', 'calmWatch', { dangle: 1 }, -1), p13 = q13.p, d13 = qd13.p;
  const z13 = X.headZ(p13, 260), cx13 = (p13.hx - p13.r + d13.hx + d13.r) / 2, cy13 = (p13.hy + d13.hy) / 2 + 1.2 * p13.r;
  X.whip(tL6, { dx: 150 });
  X.shot(KW, tL6, t14, { label: '13 at the ER (wide: table + doctor)', cam: X.KC(tL6, [[tL6, cx13, cy13, z13 * 0.98], [t14, cx13, cy13 - 10, z13 * 1.03]]),
    people: [X.who('doc', d13, [[tL6, 'calmWatch', qd13.o]]), X.who('me', p13, [[tL6, 'armUp266', q13.o]])] });
  X.tops(tL6, t14, [flush(p13, 'armUp266', q13.o, tL6, () => 0.4)]);
  // ---------- V14 too deep to heal on its own: the doctor shakes her head, palm out (clinic_b, another subject) ----------
  const KB = 'clinic_b', q14 = seated(KB, 'docHip', 'doc', 'docNo266', { dangle: 1 }, -1), p14 = q14.p, z14 = X.headZ(p14, 420);
  X.shot(KB, t14, tL7, { label: '14 too deep to heal (the doctor shakes her head)', cam: X.KC(t14, [[t14, p14.hx + 0.3 * p14.r * p14.f, p14.hy + 1.2 * p14.r, z14 * 0.97], [tL7, p14.hx + 0.3 * p14.r * p14.f, p14.hy + 1.15 * p14.r, z14 * 1.05]]),
    people: [X.who('doc', p14, [[t14, 'docNo266', q14.o]])] });
  // ---------- V15 [board] surgeons take thin skin from her leg ----------
  X.whip(tL7, { zoom: 0.16 });
  X.board(B.graftBoard, tL7, t16, { label: '15 board: thin skin from her leg', bg: '#2E8F8A', cam: X.KC(tL7, [[tL7, 540, 960, 1.0], [t16, 540, 980, 1.05]], false) });
  // ---------- V16 and patch it over the burn: seated on the table, the neat patch, relieved (clinic_a) ----------
  const KA = 'clinic_a', A16 = { dangle: 1, happy: 1, at: 0 }, q16 = seated(KA, 'patHip', 'hero', 'armUp266', A16, 1), p16 = q16.p, z16 = X.headZ(p16, 420);
  X.whip(t16, { dx: -150 });
  X.shot(KA, t16, tGag, { label: '16 patched over the burn (relieved)', cam: X.KC(t16, [[t16, p16.hx + 0.3 * p16.r, p16.hy + 1.3 * p16.r, z16 * 0.97], [tGag, p16.hx + 0.3 * p16.r, p16.hy + 1.25 * p16.r, z16 * 1.04]]),
    people: [X.who('me', p16, [[t16, 'armUp266', q16.o]])] });
  X.tops(t16, tGag, [patch(p16, 'armUp266', q16.o, t16)]);
  // ---------- V17 THE GAG (hard cut, music stops): now mom drives so slowly: chin forward, white-knuckle grip, creeping (car_d) ----------
  const CDd = 'car_d', qD17 = sit(CDd, carDriver(X, CDd, 'mom', -1, { steer: 0.02 })), pD = qD17.p, zD = X.headZ(pD, 420);
  X.shot(CDd, tGag, tJog, { label: '17 gag: mom drives so slowly (tense, creeping)', cam: X.KC(tGag, [[tGag, pD.hx, pD.hy + 0.25 * pD.r, zD * 0.97], [tJog, pD.hx, pD.hy + 0.2 * pD.r, zD * 1.06]]),
    people: [X.who('mom', pD, [[tGag - 1, 'tense266', qD17.o]])], fore: [layer(CDd, 'dash')] });
  // ---------- V18 a guy jogging passes them: she slumps in the rider profile, a jogger runs past her window, ahead of the car (car_ps) ----------
  const q18 = sit(CQ, carRider(X, CQ, 'hero', -1, 'slump266', {})), p18 = q18.p, z18 = X.headZ(p18, 360), sill = 1285;
  const pJ = X.place(CQ, [800, 960, 900], 'jog', 'run', { rate: 1 }, 0.25, -1), spJ = abs((ACTIONS.run(1, { rate: 1 }).dx || 1) * pJ.sc), rJ = 230 / max(0.5, END - tJog) / spJ;
  X.shot(CQ, tJog, END, { label: '18 gag: a guy jogging passes them', cam: X.KC(tJog, [[tJog, p18.hx + 0.9 * p18.r * p18.f, p18.hy + 0.9 * p18.r, z18], [END, p18.hx + 0.9 * p18.r * p18.f, p18.hy + 0.9 * p18.r, z18 * 1.03]]),
    people: [X.who('jog', pJ, [[tJog, 'run', { rate: rJ }]], { clipBelow: sill }), X.who('me', p18, [[tJog, 'slump266', q18.o]])], fore: [layer(CQ, 'console')] });
  X.tops(tJog, END, [patch(p18, 'slump266', q18.o, tJog)]);
  // ---------- plates: seats + the diner daytime covers ----------
  regPlate(DN, (g, tl, v, so, t) => { B.cafeCover(g, pt(DN, 'banner'), t); B.dayWindow(g, 1135, 615, 1620, 1225, t); (SE[DN] || []).forEach((f) => f()); });
  regPlate(DB, (g, tl, v, so, t) => { B.cafeCover(g, [pt(DB, 'banner')[0], pt(DB, 'banner')[1] + 150], t); (SE[DB] || []).forEach((f) => f()); });
  for (const a of ANG) if (a !== DN && a !== DB) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['coffee', 'skin.', 'school,', 'grabs', 'hot', 'mom', 'bump,', 'pours', 'arm.', 'burn', 'layer', 'seconds.', 'pulls', 'numb,', 'bad', 'ER,', 'deep', 'leg', 'patch', 'slowly,', 'jogging', 'passes'], yAt: () => 1480 });
  X.sf(0.2, 'sizzle', -14); X.sf(t4 - 0.1, 'whoosh', -12); X.sf(w(3, 'bump'), 'thump', -10); X.sf(w(3, 'pours') + 0.05, 'sizzle', -13); X.sf(t9 - 0.1, 'whoosh', -12); X.sf(t12 + 0.3, 'heartbeat', -15); X.sf(tL7 - 0.1, 'whoosh', -12); X.sf(tGag, 'lowhit', -8);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, t2, 'room']] });
}
