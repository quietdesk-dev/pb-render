// kit/wide/v3l223.js (W1d 12-18): s223 "What If You Got Hit by a Jumping Whale". From spec-skeleton.js (U1) + the v3l206p / v3l215 patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s223-SHOTLIST.md. Real look (guyE: buzz cut, goatee) in an orange-red tee, the same skin in every view.
// NEW SETS (kit/lib/sets.js, W1d): boat_a/c/w (the tour boat deck), helm_a (the wheelhouse), sea_w/sea_c (the open ocean), rescue_a (the orange rescue boat).
// Library: living_a, living_v (the TV). Whales, splashes and the ship's wheel are 2D (kit/lib/boards223.js). Every cut hangs on a word (cloud take, exact words).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, quad, PL, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, holdAt, legTo } from './people.js';
import * as B from '../lib/boards223.js';
const ANG = ['boat_c', 'boat_a', 'sea_w', 'helm_a', 'sea_c', 'rescue_a', 'living_v', 'living_a'];
const X = await S0('s223-whale-on-boat', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyE, kind: 'tee', top: '#FF5A36', pants: '#2A2E5A' };
CAST.capt = { ...REAL_CAST.oldA, kind: 'polo', top: '#1E3A8A', pants: '#3A3E4A' };
CAST.t1 = { ...REAL_CAST.girlB }; CAST.t2 = { ...REAL_CAST.guyB, kind: 'tee', top: '#2AA05A' };
CAST.crew = { ...REAL_CAST.guyC, kind: 'polo', top: '#F2A21E', pants: '#2A2E3A' };
// ---- acts (arms from the shoulder at the side; nothing crosses the eyes) ----
ACTIONS.cheer223 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), b = abs(sin(t * 6.5));
  P.ry -= 14 * b; P.lean += 0.06 * sin(t * 6.5); reach(P, 'F', [S[0] + 66, S[1] - 6 - 26 * b], PI / 2 + 0.2); reach(P, 'B', [S[0] - 26, S[1] + 40 + 14 * b], -0.3);
  P.hF = 'point'; P.ex = 'grin'; P.mouth = 0.4 + 0.3 * b; P.head = -0.08 + 0.06 * sin(t * 6.5); return P; };
ACTIONS.film223 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), up = ss((t - (o.at ?? -1)) / 0.45);
  holdAt(P, 'F', 'phone', [S[0] + lerp(26, 58, up) + 6 * up * sin(t * 4), S[1] + lerp(40, -30, up) + 5 * sin(t * 5)], lerp(-1.2, 0.1, up)); P.lean += 0.07 * sin(t * 3.2); P.ry -= 6 * abs(sin(t * 4)); reach(P, 'B', [S[0] - 8, S[1] + 62], 0.1);
  P.ex = o.ex || (up > 0.5 ? 'grin' : 'happy'); P.mouth = up > 0.5 ? 0.35 : 0.1; P.head = -0.06; return P; };
ACTIONS.awe223 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss((t - (o.at ?? 0)) / 0.3), tr = 2 * sin(t * 23);
  P.lean -= 0.14 * k; P.head = -0.22 * k; if (o.phone) holdAt(P, 'F', 'phone', [S[0] + 34, S[1] + 46 + tr], -0.4); else reach(P, 'F', [S[0] + 36, S[1] + 40 + tr], 0.6);
  reach(P, 'B', [S[0] - 30, S[1] + 40 - tr], -0.4); P.hF = o.phone ? P.hF : 'spread'; P.hB = 'spread'; P.ex = k > 0.3 ? 'shocked' : 'happy'; P.mouth = 0.85 * k; return P; };
ACTIONS.swim223 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), pop = 1 - ss(t / 0.35);
  P.ry -= 70 * (1 - pop) + 3 + 3 * sin(t * 4); reach(P, 'F', [S[0] + 46 + 4 * sin(t * 9), S[1] - 14 + 6 * sin(t * 7)], PI - 0.6); reach(P, 'B', [S[0] - 40 + 4 * sin(t * 8 + 1), S[1] - 10 + 5 * sin(t * 6)], PI + 0.6);
  P.hF = P.hB = 'spread'; P.ex = 'scared'; P.mouth = 0.75; P.head = -0.1; return P; };
ACTIONS.tumble223 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P);
  reach(P, 'F', [S[0] + 40, S[1] - 22 + 9 * sin(t * 6)], PI - 0.5); reach(P, 'B', [S[0] - 34, S[1] - 14 + 8 * sin(t * 5 + 1)], PI + 0.6);
  legTo(P, 'F', [P.rx + 34, P.ry + 80 + 10 * sin(t * 4)]); legTo(P, 'B', [P.rx - 26, P.ry + 86 - 10 * sin(t * 4)]);
  P.rot = (o.rot0 ?? 0.5) + (o.spin ?? 0.35) * t; P.ex = 'scared'; P.mouth = 0.3; P.hF = P.hB = 'spread'; return P; };
ACTIONS.fly223 = (t, o = {}) => { const P = ACTIONS.calmWatch(0, o), S = shoulderOf(P);
  reach(P, 'F', [S[0] + 44, S[1] - 34], PI - 0.3); reach(P, 'B', [S[0] - 40, S[1] - 26], PI + 0.4); legTo(P, 'F', [P.rx + 40, P.ry + 74]); legTo(P, 'B', [P.rx - 30, P.ry + 84]);
  P.rot = -0.55; P.ex = 'shocked'; P.mouth = 0.95; P.hF = P.hB = 'spread'; return P; };
ACTIONS.reachS223 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), rise = ss((t - 0.3) / 0.9);
  P.ry -= 30 * rise - 2 * sin(t * 4); reach(P, 'F', [S[0] + 34, S[1] - 54], PI - 0.4); reach(P, 'B', [S[0] + 12, S[1] - 62], PI - 0.15); P.hF = P.hB = 'grip'; P.ex = rise > 0.6 ? 'tired' : 'scared'; P.mouth = 0.5; P.head = -0.12; return P; };
ACTIONS.haul223 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), rise = ss((t - 0.3) / 0.9); P.lean += 0.5 - 0.22 * rise;
  if (o.tF) { reach(P, 'F', o.tF(t), 0.3); reach(P, 'B', o.tB(t), 0.3); } P.hF = P.hB = 'grip'; P.ex = 'determined'; P.mouth = 0.3; return P; };
ACTIONS.stare223 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss((t - (o.at ?? 0.4)) / 0.4); P.lean += 0.12 * k;
  reach(P, 'F', [S[0] + 22, S[1] + 60], 0.2); reach(P, 'B', [S[0] - 4, S[1] + 62], 0.1); P.ex = k > 0.4 ? 'shocked' : 'tired'; P.mouth = 0.7 * k; return P; };
const steer = (s, t) => { let i = 0; while (i + 1 < s.length && t >= s[i + 1][0]) i++; const a = s[i], b = s[min(i + 1, s.length - 1)]; if (a === b || t <= a[0]) return a[1]; return lerp(a[1], b[1], ss((t - a[0]) / (b[0] - a[0]))); };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const P3 = (ang, v) => X.proj(ang, v);   // world (final metres) -> plate px [x, y, ppm]
  const standAt = (ang, head, feet, who, act, o, f) => { const h = P3(ang, head), p = X.place(ang, h, who, act, o, 0.25, f), a = X.jointAt(p, act, 0, o, 'AB'), fl = P3(ang, feet), dy = fl[1] - a[1] - 0.12 * p.r; return X.place(ang, [h[0], h[1] + dy, h[2]], who, act, o, 0.25, f); };
  // ---- word times (cloud take, exact) ----
  const tLand = w(1, 'and') - 0.05, tHere = w(1, "here's") - 0.05, tHe2 = w(2, 'he') - 0.05, tHolds = w(2, 'holds'), tL3 = w(3, 'the') - 0.05, tSteers = w(3, 'steers');
  const tThen = w(4, 'then') - 0.05, tLeaps = w(4, 'leaps'), tRight = w(4, 'right') - 0.05, tAs = w(5, 'as') - 0.05, tThree = w(5, 'three'), tL6 = w(6, 'it') - 0.05, tSlams = w(6, 'slams');
  const tHes = w(7, "he's") - 0.05, tAnd7 = w(7, 'and') - 0.05, tSweeps = w(7, 'sweeps'), tL8 = w(8, 'another') - 0.05, tPhone = w(8, 'phone') - 0.05, tThat = w(9, 'that') - 0.05;
  const tShows = w(9, 'shows') - 0.05, tGag = w(9, 'the', 2) - 0.05, tHim = w(9, 'and') - 0.05;
  const camIn = (ang, cx, cy, z) => { const W = PL[ang].meta.w, H = PL[ang].meta.h, zz = max(z, 1080 / W + 0.01, 1920 / H + 0.01); return [min(max(cx, 540 / zz), W - 540 / zz), min(max(cy, 960 / zz), H - 960 / zz), zz]; };
  const KCin = (ang, t0, keys) => X.KC(t0, keys.map(([t, cx, cy, z]) => [t, ...camIn(ang, cx, cy, z)]));
  const scr = (c, sx, sy) => [c[0] + (sx - 540) / c[2], c[1] + (sy - 960) / c[2]];   // a screen point of a still camera c = [cx, cy, z] -> plate px
  // ---------- V1 FRAME 0 (boat_c, from the bow): he points at a whale's tail rising out at sea (starboard = screen left), grinning ----------
  const BC = 'boat_c', p1 = standOn(X, BC, 'rail', 'hero', 'cheer223', {}, 1), z1 = X.headZ(p1, 380), clip1 = (p) => p.hy + 3.6 * p.r;
  const c1 = camIn(BC, p1.hx - 1.5 * p1.r, p1.hy + 1.25 * p1.r, z1), flk = scr(c1, 820, 600), flkS = 1.0 / c1[2];
  X.shot(BC, 0, tLand, { label: '1 he goes whale watching (points at a tail at sea)', cam: KCin(BC, 0, [[0, c1[0], c1[1], c1[2] * 0.98], [tLand, c1[0] - 0.1 * p1.r, c1[1], c1[2] * 1.04]]),
    people: [{ ...X.who('me', p1, [[0, 'cheer223', {}]], { clipBelow: clip1(p1) }), yaw: 0.5 }],
    fore: [(g, tl, v, t) => { B.fluke(g, flk[0], flk[1] + 40 * flkS * sin(t * 3), flkS * 0.6, t, ss((t + 0.6) / 1.2)); B.gulls(g, scr(c1, 1250 - 560 * t, 250)[0], scr(c1, 0, 250)[1], 1.3 / c1[2], t, 3); B.spout(g, flk[0] - 150 * flkS, flk[1] + 10 * flkS, flkS * 0.45, 0.5 + t * 0.5); }] });
  X.key(0, tLand, 'fluke', () => [flk[0] - 145 * flkS, flk[1] - 60 * flkS, flk[0] + 145 * flkS, flk[1] + 100 * flkS]);
  // ---------- V2 and a whale landed on the boat (boat_a, outside the starboard rail): the whale comes down on the deck behind him, he recoils ----------
  const BA = 'boat_a', clipA = P3(BA, [0.98, 0.42, -1.25])[1] - 4, p2 = standAt(BA, [0.8, 0.83, -1.25], [0.8, 0, -1.25], 'hero', 'awe223', { at: 0.25, phone: 1 }, -1), z2 = X.headZ(p2, 330);
  const c2 = camIn(BA, p2.hx - 0.6 * p2.r, p2.hy + 1.6 * p2.r, z2), dk2 = scr(c2, 220, 820), L2 = 1000 / c2[2], land = (t) => ss((t - tLand - 0.05) / 0.75);
  X.whip(tLand, { dx: 150 });
  X.shake(tLand + 0.8, 20, 0.45);
  X.shot(BA, tLand, tHere, { label: '2 a whale lands on the boat (behind him)', cam: KCin(BA, tLand, [[tLand, c2[0], c2[1], c2[2] * 0.98], [tHere, c2[0], c2[1], c2[2] * 1.0]]),
    people: [{ ...X.who('me', p2, [[tLand, 'awe223', { at: 0.25, phone: 1 }]], { clipBelow: clipA }), yaw: 0.6 }],
    fore: [(g, tl, v, t) => { const k = land(t); B.humpback(g, lerp(dk2[0] + 0.25 * L2, dk2[0], k), lerp(dk2[1] - 0.9 * L2, dk2[1], k), L2, lerp(2.3, 1.98, k), { u: t, wet: 1, pec: 0.1 }); B.splash(g, dk2[0] - 0.1 * L2, dk2[1] + 0.35 * L2, 1.2 / c2[2], (t - tLand - 0.75) / 0.9); }] });
  // ---------- V3 Here's what happened. On a small tour boat (sea_w, the drone wide): the little boat on the open ocean, a spout far off ----------
  const SW = 'sea_w', st2 = P3(SW, [0, 0.4, 1.6]), bw2 = P3(SW, [0, 0.4, -3.2]), bLen = Math.hypot(bw2[0] - st2[0], bw2[1] - st2[1]), bmx = (st2[0] + bw2[0]) / 2, bmy = (st2[1] + bw2[1]) / 2, WL = bLen * 1.0;
  const c3 = camIn(SW, bmx, bmy - 0.15 * bLen, 0.7), sp3 = P3(SW, [-4, -0.42, -9]);
  X.whip(tHere, { dx: -150 });
  X.shot(SW, tHere, tHe2, { label: '3 a small tour boat on the open ocean (drone wide)', cam: KCin(SW, tHere, [[tHere, c3[0], c3[1], c3[2] * 1.0], [tHe2, c3[0], c3[1] - 20, c3[2] * 1.05]]),
    fore: [(g, tl, v, t) => { B.spout(g, sp3[0], sp3[1], sp3[2] / 300, 0.3 + (t - tHere) * 0.5); const q = scr(c3, -300 + 560 * (t - tHere), 380); B.gulls(g, q[0], q[1], 1.7 / c3[2], t, 3); }] });
  // ---------- V4 he holds up his phone (boat_c, the bow): the phone goes up on "holds" ----------
  const p4 = standOn(X, BC, 'rail', 'hero', 'film223', { at: tHolds - tHe2 }, -1), z4 = X.headZ(p4, 440), t2c = standOn(X, BC, 'rail2', 't2', 'calmWatch', {}, -1);
  const c4 = camIn(BC, p4.hx + 0.2 * p4.r, p4.hy + 1.3 * p4.r, z4);
  X.whip(tHe2, { dx: 150 });
  X.shot(BC, tHe2, tL3, { label: '4 he holds up his phone', cam: KCin(BC, tHe2, [[tHe2, c4[0], c4[1], c4[2] * 0.97], [tL3, c4[0], c4[1] - 0.05 * p4.r, c4[2] * 1.04]]),
    people: [{ ...X.who('me', p4, [[tHe2, 'film223', { at: tHolds - tHe2 }]], { clipBelow: clip1(p4) }), yaw: 0.6 }] });
  // ---------- V5 the captain steers closer to a humpback (helm_a): he turns the wheel on "steers", a spout + the whale's back in the starboard window ----------
  ACTIONS.drive223 = ACTIONS.drive223 || ((t, o) => { const P = ACTIONS.drive(t, o); P.head = (P.head || 0) + 0.1 * sin(t * 3); P.mouth = 0.3 + 0.25 * sin(t * 9); return P; });
  const HA = 'helm_a', DR = { steer: [[0, 0], [1.1, 0], [1.7, -0.6], [2.3, 0.4], [tSteers - tL3 + 1.0, 0.4], [tSteers - tL3 + 1.6, 1.3], [9, 1.3]], ex: 'happy' }, qC = seated(HA, 'seatHip', 'capt', 'drive223', DR, -1), pC = qC.p, zC = X.headZ(pC, 400);
  const D0 = ACTIONS.drive(0, DR), hub = [pC.x + (D0.rx + 44) * pC.sc * pC.f, pC.y + (D0.ry - 40) * pC.sc], rimR = 19 * pC.sc;
  const winQ = [[0.65, 0.88, 0.25], [0.65, 0.88, 1.1], [0.65, 0.5, 1.1], [0.65, 0.5, 0.25]].map((v) => P3(HA, v)), farW = P3(HA, [9, -0.42, 2.4]);
  X.whip(tL3, { dx: -150 });
  X.shot(HA, tL3, tThen, { label: '5 the captain steers closer to a humpback', cam: KCin(HA, tL3, [[tL3, pC.hx - 0.4 * pC.r, pC.hy + 1.2 * pC.r, zC * 0.97], [tThen, pC.hx - 0.4 * pC.r, pC.hy + 1.15 * pC.r, zC * 1.05]]),
    people: [{ ...X.who('capt', pC, [[tL3 - 1, 'drive223', DR]]), yaw: 0.3 }],
    fore: [(g, tl, v, t) => B.wheel223(g, hub[0], hub[1], rimR, steer(DR.steer, t - tL3 + 1) * pC.f)] });
  regPlate(HA, (g, tl, v, so, t) => { (SE[HA] || []).forEach((f) => f()); g.save(); g.beginPath(); winQ.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); g.clip();
    const s = farW[2] / 120, k = (t - tL3) / 2.3; B.humpback(g, farW[0] + lerp(-150, 260, k), farW[1] + 30 * s - 40 * s * sin(t * 3), 700 * s, 0.06 + 0.08 * sin(t * 3), { u: t, flip: 1 }); B.spout(g, farW[0] + 300 * s, farW[1] - 10 * s, s * 0.9, 0.5 + 0.4 * fr2(t)); g.restore(); });
  // ---------- V6 then the whale leaps out of the water (sea_w, the starboard side): it bursts up beside the boat on "leaps" ----------
  const sea6 = P3(SW, [2.3, -0.42, -1.4]), leap = (t) => ss((t - tLeaps + 0.15) / 0.8), c6 = camIn(SW, (sea6[0] + bmx) / 2, sea6[1] - 0.55 * WL, 1080 / (bLen * 1.9));
  X.whip(tThen, { zoom: 0.16 });
  X.shot(SW, tThen, tRight, { label: '6 the whale leaps out of the water', cam: KCin(SW, tThen, [[tThen, c6[0], c6[1], c6[2]], [tRight, c6[0], c6[1] - 20, c6[2] * 1.04]]),
    fore: [(g, tl, v, t) => { const q = scr(c6, 1250 - 700 * (t - tThen), 380 - 60 * (t - tThen)); B.gulls(g, q[0], q[1], 1.7 / c6[2], t, 3); const k = leap(t); if (k <= 0) { const r = ss((t - tThen) / 0.5); B.humpback(g, sea6[0] + 0.15 * WL + 0.2 * WL * (t - tThen), sea6[1] + lerp(0.2, 0.08, r) * WL, WL * 0.9, 0.02, { u: t }); B.foam(g, sea6[0] + 0.2 * WL + 0.2 * WL * (t - tThen), sea6[1], 0.35 * WL, t, 0.9); } if (k > 0) B.humpback(g, sea6[0], lerp(sea6[1] + 0.3 * WL, sea6[1] - 0.4 * WL, k), WL, -PI / 2 + 0.3, { u: t, wet: 1, pec: 0.5 * sin(t * 3) }); B.splash(g, sea6[0], sea6[1], bLen / 300, (t - tLeaps) / 1.0); }] });
  // ---------- V7 right beside them (boat_a): the whale rises right beside the rail (foreground left), he leans back in shock ----------
  const p7 = standAt(BA, [0.8, 0.83, -1.25], [0.8, 0, -1.25], 'hero', 'awe223', { at: 0.1, phone: 1 }, -1), z7 = X.headZ(p7, 360), c7 = camIn(BA, p7.hx - 0.5 * p7.r, p7.hy + 1.5 * p7.r, z7), wh7 = scr(c7, 200, 760), L7 = 1700 / c7[2];
  X.whip(tRight, { dx: 150 });
  X.shake(tRight + 0.1, 10, 0.3);
  X.shot(BA, tRight, tAs, { label: '7 right beside them: the whale rises at the rail', cam: KCin(BA, tRight, [[tRight, c7[0], c7[1], c7[2] * 0.97], [tAs, c7[0], c7[1], c7[2] * 1.0]]),
    people: [{ ...X.who('me', p7, [[tRight, 'awe223', { at: 0.1, phone: 1 }]], { clipBelow: clipA }), yaw: 0.6 }],
    fore: [(g, tl, v, t) => { const u = t - tRight; B.humpback(g, wh7[0], wh7[1] + lerp(0.25, 0, ss(u / 0.9)) * L7, L7, PI / 2 + 0.1, { u: t, wet: 1, pec: 0.1, flip: 1 }); }] });
  // ---------- V8 [board] it weighs about as much as three school buses (the pier scale) ----------
  X.whip(tAs, { zoom: 0.16 });
  X.board(B.scaleBoard, tAs, tL6, { label: '8 board: the whale vs three school buses on a scale', bg: '#2A7AF0', o: { busAt: tThree - tAs - 0.1 }, cam: X.KC(tAs, [[tAs, 540, 1000, 1.0], [tL6, 540, 1040, 1.07]], false) });
  // ---------- V9 it slams down on the front of the boat (sea_w, framed on the bow): the whale crashes onto the bow, the boat jolts ----------
  const slam = (t) => ss((t - tSlams + 0.25) / 0.45), c9 = camIn(SW, bw2[0], bw2[1] - 0.3 * bLen, 0.85);
  X.whip(tL6, { dx: -150 });
  X.shake(tSlams + 0.2, 26, 0.5); X.roll(tSlams + 0.2, tHes, 0.05, 0.4);
  X.shot(SW, tL6, tHes, { label: '9 it slams down on the front of the boat', cam: KCin(SW, tL6, [[tL6, c9[0], c9[1], c9[2] * 0.97], [tHes, c9[0], c9[1], c9[2] * 1.03]]),
    fore: [(g, tl, v, t) => { const k = slam(t), sl = ss((t - tSlams - 0.45) / 1.5); B.humpback(g, lerp(bw2[0] + 0.5 * bLen, bw2[0] + 0.0 * bLen, k), lerp(bw2[1] - 1.0 * bLen, bw2[1] - 0.2 * bLen, k) - 0.05 * bLen * abs(sin(t * 5)) * sl, WL * 0.85, lerp(-1.2, -0.35, k) + 0.2 * sin(t * 5) * sl, { u: t, wet: 1, flip: 1, tail: 0.3 * sin(t * 7) }); if (sl > 0) B.foam(g, bw2[0] + 0.2 * bLen, bw2[1] + 0.05 * bLen, 0.5 * bLen, t, 0.8);
      B.splash(g, bw2[0] + 0.3 * bLen, bw2[1] + 0.05 * bLen, bLen / 260, (t - tSlams - 0.2) / 0.9); if (t > tSlams + 1.0) B.splash(g, bw2[0] + 0.15 * bLen, bw2[1] + 0.08 * bLen, bLen / 300, ((t - tSlams - 1.0) % 0.7) / 0.7); B.splash(g, bw2[0] - 0.25 * bLen, bw2[1] + 0.1 * bLen, bLen / 320, (t - tSlams - 0.3) / 0.9); }] });
  // ---------- V10 he's thrown into the ocean (sea_c, at the waterline by the hull): he pops up out of a splash, flailing ----------
  const SC = 'sea_c', p10a = X.place(SC, 'swimHead', 'hero', 'swim223', {}, 0.25, 1), p10 = X.place(SC, [p10a.hx, p10a.hy + 70 * p10a.sc, ppm(SC, 'swimHead')], 'hero', 'swim223', {}, 0.25, 1), z10 = X.headZ(p10, 380), wat10 = pt(SC, 'swimWater')[1];
  X.whip(tHes, { dx: 150 });
  X.shot(SC, tHes, tAnd7, { label: "10 he's thrown into the ocean (pops up, flailing)", cam: X.KC(tHes, [[tHes, p10a.hx + 0.3 * p10a.r, p10a.hy + 0.9 * p10a.r, z10 * 0.96], [tAnd7, p10a.hx + 0.3 * p10a.r, p10a.hy + 0.85 * p10a.r, z10 * 1.04]]),
    people: [X.who('me', p10, [[tHes, 'swim223', {}]], { clipBelow: wat10, touch: false })],
    fore: [(g, tl, v, t) => { B.foam(g, p10.hx, wat10, 2.6 * p10.r, t); B.splash(g, p10.hx, wat10, p10.r / 70, (t - tHes) / 0.8); B.drops(g, p10.hx - 3 * p10.r, p10a.hy - 4 * p10.r, 6 * p10.r, 6 * p10.r, t, 18); }] });
  // ---------- V11 [scene board] and a giant fin sweeps past him (underwater, bright turquoise) ----------
  const actU = { who: 'hero', x: 540, y: 1180, s: 1.25, f: 1, act: [[0, 'tumble223', { rot0: 0.4, spin: 0.3 }]] };
  X.whip(tAnd7, { zoom: 0.18 });
  X.board(B.underBoard, tAnd7, tL8, { label: '11 underwater: a giant fin sweeps past him', diagram: false, bg: '#16B0D8', o: { sweepAt: tSweeps - tAnd7, actor: actU }, cam: X.KC(tAnd7, [[tAnd7, 540, 960, 1.0], [tL8, 540, 940, 1.08]], false) });
  // ---------- V12 another boat pulls him out (rescue_a): the crewman on the swim platform hauls him up by the wrists ----------
  const RA = 'rescue_a', oS = {}, pS = X.place(RA, [0.45, 0.0, 2.3], 'hero', 'reachS223', oS, 0.25, 1), pCr = standAt(RA, [0.55, 0.54, 1.8], [0.55, -0.29, 1.8], 'crew', 'calmWatch', {}, -1), watR = P3(RA, [0.45, -0.42, 2.3])[1];
  const loc = (W) => [(W[0] - pCr.x) / (pCr.sc * pCr.f), (W[1] - pCr.y) / pCr.sc], oCr = { tF: (tt) => loc(X.jointAt(pS, 'reachS223', tt, oS, 'WF')), tB: (tt) => loc(X.jointAt(pS, 'reachS223', tt, oS, 'WB')) };
  const zR = min(X.headZ(pS, 380), 1920 / (watR - pCr.hy + 2.6 * pCr.r), 1080 / (pCr.hx - pS.hx + 2.6 * pS.r)), cxR = (pS.hx + pCr.hx) / 2, cyR = (pCr.hy - 1.2 * pCr.r + watR + 0.6 * pS.r) / 2;
  X.whip(tL8, { dx: -150 });
  X.shot(RA, tL8, tPhone, { label: '12 another boat pulls him out', cam: X.KC(tL8, [[tL8, cxR, cyR, zR * 0.97], [tPhone, cxR, cyR - 0.2 * pS.r, zR * 1.03]]),
    people: [X.who('crew', pCr, [[tL8, 'haul223', oCr]]), X.who('me', pS, [[tL8, 'reachS223', oS]], { clipBelow: watR, touch: false })],
    fore: [(g, tl, v, t) => { B.foam(g, pS.hx, watR, 2.4 * pS.r, t); B.drops(g, pS.hx - 1.5 * pS.r, pS.hy - 0.5 * pS.r, 3 * pS.r, 5 * pS.r, t, 14); }] });
  // ---------- V13 [board] phone gone: his phone sinks into the deep, still lit ----------
  X.whip(tPhone, { zoom: 0.16 });
  X.board(B.phoneBoard, tPhone, tThat, { label: '13 phone gone: it sinks into the deep', diagram: false, bg: '#0E7ACC', cam: X.KC(tPhone, [[tPhone, 540, 960, 1.0], [tThat, 540, 1000, 1.06]], false) });
  // ---------- V14 that night, the news (living_v, the TV): BREAKING, the headline, a photo slides in ----------
  const LV = 'living_v', TQ = quad(LV, 'tv'), tx0 = min(TQ[0][0], TQ[3][0]), ty0 = min(TQ[0][1], TQ[1][1]), tw = max(TQ[1][0], TQ[2][0]) - tx0, th = max(TQ[2][1], TQ[3][1]) - ty0;
  X.whip(tThat, { dx: 150 });
  X.shot(LV, tThat, tShows, { label: '14 that night, the news', cam: X.KC(tThat, [[tThat, tx0 + tw / 2, ty0 + th / 2 + 60, 1.0], [tShows, tx0 + tw / 2, ty0 + th / 2 + 50, 1.07]]),
    fore: [(g, tl, v, t) => B.newsTV(g, TQ, t - tThat, { photoAt: 0.5 })] });
  X.key(tThat, tShows, 'tv', () => [tx0, ty0, tx0 + tw, ty0 + th]);
  // ---------- V15 shows the other boat's photo (living_a): he stares from the couch, leans in, mouth open ----------
  const LA = 'living_a', qL = seated(LA, 'couchHip', 'hero', 'stare223', { at: 0.5 }), pL = qL.p, zL = X.headZ(pL, 420);
  X.whip(tShows, { dx: -150 });
  X.shot(LA, tShows, tGag, { label: "15 he stares at the other boat's photo on TV", cam: X.KC(tShows, [[tShows, pL.hx + 0.2 * pL.r, pL.hy + 1.2 * pL.r, zL * 0.97], [tGag, pL.hx + 0.2 * pL.r, pL.hy + 1.1 * pL.r, zL * 1.05]]),
    people: [X.who('me', pL, [[tShows, 'stare223', qL.o]])], fore: [layer(LA, 'table'), (g, tl, v, t) => glow(g, pL.hx + 6 * pL.r, pL.hy, 5 * pL.r, 'rgba(120,170,255,0.6)', 0.18)] });
  // ---------- V16 THE GAG (hard cut, music stops, low hit): the photo: the whale midair, and him flying off the deck (punch in on "and him") ----------
  const actG = { who: 'hero', x: 230, y: 1130, s: 0.85, f: -1, act: [[0, 'fly223', {}]] };
  X.board(B.photoBoard, tGag, tHim, { label: '16 gag: the photo: the whale midair', diagram: false, o: { actor: actG }, cam: X.KC(tGag, [[tGag, 540, 960, 1.0], [tHim, 540, 940, 1.05]], false) });
  X.board(B.photoBoard, tHim, END, { tl0: tGag, label: '16 gag: and him flying off the deck', diagram: false, o: { actor: actG }, cam: X.KC(tHim, [[tHim, 330, 860, 1.6], [END, 330, 850, 1.7]], false) });
  // ---------- plates ----------
  for (const a of ANG) if (a !== HA) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps the whoosh budget; nothing on "Here's") ----------
  X.caps({ em: ['whale', 'landed', 'boat', 'phone', 'captain', 'humpback', 'leaps', 'beside', 'three', 'buses', 'slams', 'thrown', 'ocean', 'fin', 'pulls', 'gone', 'news', 'photo', 'midair', 'flying'], yAt: () => 1400 });
  X.sf(tLand - 0.1, 'whoosh', -11); X.sf(tLand + 1.1, 'giant', -8); X.sf(tL3 - 0.1, 'whoosh', -12); X.sf(tLeaps, 'wind', -14); X.sf(tRight + 0.05, 'thump', -12);
  X.sf(tThree + 0.15, 'thump', -14); X.sf(tThree + 0.35, 'thump', -14); X.sf(tThree + 0.55, 'thump', -14); X.sf(tSlams + 0.2, 'giant', -6); X.sf(tHes - 0.1, 'whoosh', -10);
  X.sf(tSweeps, 'wind', -15); X.sf(tPhone + 0.2, 'pop', -16); X.sf(tThat + 0.1, 'ding', -16); X.sf(tGag, 'lowhit', -8); X.sf(tHim + 0.1, 'boing', -14);
  return X.done({ music: { t0: 0, t1: tGag } });
}
const fr2 = (t) => t - Math.floor(t);
