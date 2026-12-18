// kit/wide/v3l257.js (W3h 12-18): s257 "What If You Scratched a Bug Bite Too Much". From spec-skeleton.js (U1) + the v3l222 (bed_teen_s seated edge), v3l249 (bath_s lid),
// v3l234 (kitchen_f stagger + kitchen_w fall + lie fit), v3l256 (ER beds, propped IV) patterns. Shot list: Videos\Powerbound\shorts-v3\READY-1218\s257-SHOTLIST.md.
// Real look: hero guyA (s6 skin, black curly hair) in a lime tee; the gag = the same guy in an orange puffy jacket + red hat + striped scarf; friends girlB + guyB (tees); doctor docA.
// The ankle: seated on the bed edge with the front foot pulled up ON the mattress (legTo), so both hands really sit on the ankle at head ~330 px.
// Place budget (30.1 s): ER 21%, bedroom 19%, yard 19%, kitchen 12%, bath 7%, boards 22%. No board in 0-3 s; boards never back to back. Hard cut only at the gag.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf, mouthOf, joints, legTo } from './people.js';
import { sweatDrops } from '../lib/boards204.js';
import { ivBag, tube } from '../lib/boards256.js';
import * as B from '../lib/boards257.js';
const ANG = ['bed_teen_s', 'er2_b', 'er2_w', 'yard_a_dusk', 'bed_teen_s_dark', 'bath_s', 'living_b', 'kitchen_w', 'er2_a', 'yard_a'];
const X = await S0('s257-scratched-bug-bite', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyA, kind: 'tee', top: '#7BD13A', pants: '#2A2E5A' };   // never change skin for a gag (a red flush = a glow)
CAST.heroW = { ...CAST.hero, kind: 'jacket', top: '#F26B1D', inner: '#FFE7C2', hat: '#C8262E' };   // the gag: a puffy winter jacket + hat (+ scarf drawn by the spec)
CAST.fr1 = { ...REAL_CAST.girlB, kind: 'tee', top: '#2FB5E8', pants: '#3A3F58' };
CAST.fr2 = { ...REAL_CAST.guyB, kind: 'tee', top: '#F2D23A', pants: '#2A2E3A' };
CAST.doc = { ...REAL_CAST.docA };
const SKH = CAST.hero.skin;
const lowB = (P, dx = 14) => { const S = shoulderOf(P); reach(P, 'B', [S[0] + dx, S[1] + 56], 0.2); };
const neckOf = (P) => { const S = shoulderOf(P), H = headOf(P); return [lerp(S[0], H[0], 0.55), lerp(S[1], H[1], 0.55)]; };
// ---------- acts ----------
// scratch257 {sp, ex}: on the bed edge, the front foot pulled up onto the mattress, leaning in, both hands digging at the ankle, fast
ACTIONS.scratch257 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }); legTo(P, 'F', [P.rx + 36, P.ry + 2]); const sp = o.sp ?? 15, s = sin(t * sp), s2 = sin(t * sp + 1.7);
  P.lean += 0.2 + 0.05 * s + 0.03 * sin(t * 3); P.head += 0.16 + 0.06 * s + 0.1 * sin(t * 6.5); P.rx += 2 * s; const J0 = joints(P), A = [lerp(J0.KF[0], J0.AF[0], 0.7), lerp(J0.KF[1], J0.AF[1], 0.7)];
  reach(P, 'F', [A[0] - 2 + 4 * s, A[1] - 3 + 8 * s], 0.6); P.hF = 'open'; reach(P, 'B', [A[0] + 4 - 4 * s2, A[1] + 1 + 7 * s2], 0.6); P.hB = 'open';
  P.ex = o.ex || 'focus'; P.mouth = 0.06 + 0.05 * max(0, s); return P; };
// swat257 {at}: seated at the table at dusk, looking around; on 'at' the front hand swats up and out at the mosquito
ACTIONS.swat257 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = max(0, sin(PI * cl((t - (o.at ?? 0.5)) / 0.35)));
  reach(P, 'F', [S[0] + 34 + 26 * k, S[1] + 44 - 64 * k], 0.8); P.hF = 'open'; reach(P, 'B', [S[0] + 30, S[1] + 52], 0.2);
  P.head += 0.05 * sin(t * 3) - 0.1 * k; P.lean += 0.02 * sin(t * 2); P.ex = k > 0.2 ? 'determined' : 'curious'; P.mouth = 0.1 + 0.2 * k; return P; };
// er257 {ex, m}: in the ER bed (bed.js body), a small head shake
ACTIONS.er257 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { exAt: [[0, o.ex || 'scared']] }); P.mouth = (o.m ?? 0.3) + 0.15 * sin(t * 7); P.head += 0.13 * sin(t * 4.2); P.lean += 0.03 * sin(t * 4.2 + 1); return P; };
// doc257 {up}: the doctor standing straight, reading a clipboard at chest height; on 'up' he looks up, worried
ACTIONS.doc257 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), up = ss((t - (o.up ?? 0.4)) / 0.25);
  reach(P, 'F', [S[0] + 40, S[1] + 36 + 2 * sin(t * 2)], 1.0); P.hF = 'fist'; reach(P, 'B', [S[0] + 16, S[1] + 54], 0.2);
  P.head = 0.22 * (1 - up) - 0.04 + 0.04 * sin(t * 2.2); P.lean += 0.02 * sin(t * 1.7); P.ex = up > 0.5 ? 'worried' : 'focus'; P.mouth = 0.06 + 0.06 * up; return P; };
// doze257 {}: lying in bed at night, asleep but restless (frowning, head tossing)
ACTIONS.doze257 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: 'tired', lookAt: [[0, 0]] }); P.ex = 'asleep'; P.head = 0.1 + 0.12 * sin(t * 2.4) + 0.05 * sin(t * 5.1); P.mouth = 0.1 + 0.1 * max(0, sin(t * 3)); return P; };
// leg257 {at}: on the toilet lid, the front leg out with the pant leg rolled up, looking down at it; on 'at' scared, the front hand hovers over the knee
ACTIONS.leg257 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }); legTo(P, 'F', [P.rx + 60, -2]); const K = joints(P).KF, at = o.at ?? 1, k = ss((t - at) / 0.3);
  P.head += 0.2 + 0.04 * sin(t * 3) + 0.04 * k; P.lean += 0.1 + 0.02 * sin(t * 2.1);
  reach(P, 'F', [K[0] + 6, K[1] - 22 - 5 * sin(t * 5)], 0.4); P.hF = 'open'; lowB(P, 22);
  P.ex = t > at ? 'scared' : 'worried'; P.mouth = 0.08 + 0.3 * k; return P; };
// limp257 {tgt}: hobbling in, wincing, the front hand reaching for the chair back (o.tgt = rig coords)
ACTIONS.limp257 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), hb = max(0, sin(t * 6)); P.lean += 0.14 + 0.1 * hb; P.rx += 14 * t + 4 * sin(t * 6); P.head += 0.12 + 0.08 * hb;
  reach(P, 'F', o.tgt || [S[0] + 44, S[1] + 34], 0.6); P.hF = 'open'; reach(P, 'B', [S[0] + 14, S[1] + 54], 0.2); P.ex = 'pain'; P.mouth = 0.3 + 0.15 * hb; return P; };
// fall257 {at}: standing, wobbling in pain; at 'at' the leg gives (people.js fall), eyes squeezed once down
ACTIONS.fall257 = (t, o = {}) => { const at = o.at ?? 0; if (t < at) { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), sw = sin(t * 4); P.lean += 0.12 * sw; P.head += 0.14; P.rx += 3 * sw;
    reach(P, 'F', [S[0] + 22 + 6 * sw, S[1] + 50], 0.2); reach(P, 'B', [S[0] + 12, S[1] + 54], 0.2); P.ex = 'pain'; P.mouth = 0.4; return P; }
  const P = ACTIONS.fall(t - at, {}); P.ex = 'pain'; P.mouth = 0.45; return P; };
// bedUp257 {ex}: propped up in the ER bed, shoulders + both arms above the blanket, the front forearm out on the blanket (the IV arm)
ACTIONS.bedUp257 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), br = sin(t * 2.2);
  P.lean += -0.06 + 0.03 * br; P.head += 0.06 + 0.1 * sin(t * 1.7); reach(P, 'F', [S[0] + 36, S[1] + 40 + 2 * br], 1.0); reach(P, 'B', [S[0] + 24, S[1] + 44 + 2 * br], 1.0); P.hF = P.hB = 'palm';
  P.ex = o.ex || 'tired'; P.mouth = 0.05; return P; };
// hot257 {}: sitting in the winter jacket in the sun: fanning his face from below with the front hand (at shoulder height, forward), mouth open, panting
ACTIONS.hot257 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), f = sin(t * 12) * (o.noFan ? 0 : 1);
  reach(P, 'F', o.noFan ? [S[0] + 30, S[1] + 50] : [S[0] + 40 + 4 * f, S[1] + 8 + 8 * f], 0.8); P.hF = 'open'; reach(P, 'B', [S[0] + 30, S[1] + 50], 0.2);
  P.head += 0.06 * sin(t * 2.5) - 0.04; P.lean += 0.03 * sin(t * 2); P.ex = 'tired'; P.mouth = 0.35 + 0.1 * sin(t * 6); P.mouthO = 1; return P; };
// eat257 {bite}: a friend at the table, a burger in the front fist; on each bite time it comes up to the mouth, chewing after
ACTIONS.eat257 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), M = mouthOf(P); let k = 0; for (const b of o.bites || []) k = max(k, max(0, sin(PI * cl((t - b + 0.3) / 0.75))));
  const Hd = headOf(P), lap = [S[0] + 36, S[1] + 44], atM = [Hd[0] + 24, Hd[1] + 28]; reach(P, 'F', [lerp(lap[0], atM[0], k), lerp(lap[1], atM[1], k)], 0.7); P.hF = 'fist'; lowB(P, 26);
  P.head += 0.05 * sin(t * 2.4) - 0.06 * k; P.ex = 'happy'; P.mouth = k > 0.6 ? 0.45 : 0.12 + 0.12 * max(0, sin(t * 9)); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const propped = (ang, who, act, o, f = 1, dy = 1.05) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  const jW = (p, act, o, t0, n = 'CF') => (t) => X.jointAt(p, act, t - t0, o, n);
  const HM = 0.45;
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, "Here's") - 0.05, c3 = w(2, 'Out') - 0.05, c4 = w(2, 'mosquito') - 0.05, c5 = w(3, 'All') - 0.05, c6 = w(3, 'bleeds') + 0.38;
  const c7 = w(4, 'slip') + 0.25, c8 = w(5, 'By') - 0.05, c9 = w(5, 'hot') - 0.05, c10 = w(6, 'He') - 0.05, c11 = w(6, 'and') - 0.05, c12 = w(7, 'In') - 0.05;
  const c13 = w(7, 'gets') - 0.05, c14 = w(7, 'arm') + 0.3, c15 = w(8, 'he') - 0.05, c16 = w(8, 'sweating') - 0.05;
  // the bite on the live front ankle (plate px), drawn on top; scr = scratch lines, bl = the tiny blood dot
  const biteAt = (p, act, o, t0, scr, bl) => (g, tl, v, t) => { const K = X.jointAt(p, act, t - t0, o, 'KF'), A = X.jointAt(p, act, t - t0, o, 'AF'), r = p.rh || p.r, P0 = [lerp(K[0], A[0], 0.8), lerp(K[1], A[1], 0.8)], P1 = [lerp(K[0], A[0], 1.02), lerp(K[1], A[1], 1.02)];
    B.shin(g, P0, P1, 0.85 * r, 0, SKH, t, 0, CAST.hero.pants); const Q = [lerp(P0[0], P1[0], 0.62), lerp(P0[1], P1[1], 0.62)]; B.bump(g, Q[0], Q[1], 0.2 * r, 1, SKH, t, scr(t), bl(t)); };
  const biteKey = (p, act, o, t0) => (t) => { const K = X.jointAt(p, act, t - t0, o, 'KF'), A = X.jointAt(p, act, t - t0, o, 'AF'), r = p.rh || p.r; return [min(K[0], A[0]) - 0.3 * r, min(K[1], A[1]), max(K[0], A[0]) + 0.3 * r, max(K[1], A[1])]; };
  // ---------- V1 FRAME 0 (bed_teen_s, lamp-lit): on the bed edge, knee up, both hands digging at the red bite on his ankle ----------
  const BS = 'bed_teen_s', T1 = -0.4, o1 = { sp: 16 }, q1 = sit(BS, { p: X.place(BS, 'seat', 'hero', 'scratch257', { seated: 1, ...o1 }, 0.25, 1, { by: 'hip' }), act: 'scratch257', o: { seated: 1, ...o1 } }), p1 = q1.p, z1 = X.headZ(p1, 380);
  X.shot(BS, 0, c1, { label: '1 he scratches a bug bite on his ankle (frame 0)', cam: X.KC(0, [[0, p1.hx + 0.7 * p1.r, p1.hy + 430 / z1, z1 * 0.95], [c1, p1.hx + 0.8 * p1.r, p1.hy + 430 / (z1 * 1.07), z1 * 1.07]]),
    people: [X.who('me', p1, [[T1, 'scratch257', q1.o]])] });
  X.tops(0, c1, [biteAt(p1, 'scratch257', q1.o, T1, () => 0.8, () => 0)]);
  X.key(0, c1, 'bite', biteKey(p1, 'scratch257', q1.o, T1));
  // ---------- V2 "and ended up in the ER." flash-forward (er2_b): the same guy in an ER bed, scared, the monitor alarm ----------
  const E2 = 'er2_b', o2 = { ex: 'scared' }, p2 = X.place(E2, 'head', 'hero', 'er257', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.whip(c1, { dx: 150 });
  X.shot(E2, c1, c2, { label: '2 ended up in the ER (flash-forward)', so: { alarm: 1 }, cam: X.KC(c1, [[c1, p2.hx + 0.3 * p2.r, p2.hy + 0.9 * p2.r, z2 * 0.96], [c2, p2.hx + 0.3 * p2.r, p2.hy + 0.85 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'er257', o2]], { clipBelow: p2.hy + 0.95 * p2.r }), front: true }], fore: [layer(E2, 'mid')] });
  // ---------- V3 "Here's why." (er2_w): the doctor reads a clipboard and looks up, worried (no SFX on Here's) ----------
  const EW = 'er2_w', oD = { up: w(1, 'why') - c2 }, pD = X.place(EW, 'nurse', 'doc', 'doc257', oD, 0.25, -1), zW = X.headZ(pD, 380), hD = jW(pD, 'doc257', oD, c2), sC = 1.15 * pD.r;
  X.whip(c2, { dx: -150 });
  X.shot(EW, c2, c3, { label: "3 here's why (the doctor reads the chart, looks up)", cam: X.KC(c2, [[c2, pD.hx - 0.7 * pD.r, pD.hy + 0.9 * pD.r, zW * 0.97], [c3, pD.hx - 0.7 * pD.r, pD.hy + 0.85 * pD.r, zW * 1.03]]),
    people: [X.who('doc', pD, [[c2, 'doc257', oD]], { clipBelow: pD.hy + 3.45 * pD.r })], fore: [layer(EW, 'mid'), (g, tl, v, t) => { const h = hD(t); B.clipboard(g, h[0], h[1] - 0.42 * sC, sC, t); }] });
  X.key(c2, c3, 'clipboard', (t) => { const h = hD(t); return [h[0] - 0.4 * sC, h[1] - 0.95 * sC, h[0] + 0.4 * sC, h[1] + 0.1 * sC]; });
  // ---------- V4 "Out in the backyard," (yard_a_dusk): at the gingham table under the string lights, a mosquito buzzes by, he swats ----------
  const YD = 'yard_a_dusk', o4 = { at: w(2, 'backyard') - c3 }, q4 = seated(YD, 'tblHip', 'hero', 'swat257', o4), p4 = q4.p, z4 = X.headZ(p4, 390);
  X.whip(c3, { dx: 150 });
  X.shot(YD, c3, c4, { label: '4 out in the backyard at dusk (he swats a mosquito)', cam: X.KC(c3, [[c3, p4.hx + 0.3 * p4.r, p4.hy + 1.3 * p4.r, z4 * 0.97], [c4, p4.hx + 0.35 * p4.r, p4.hy + 1.3 * p4.r, z4 * 1.05]]),
    people: [X.who('me', p4, [[c3, 'swat257', q4.o]])], fore: [layer(YD, 'patio'), (g, tl, v, t) => { const r = p4.r, u = t - c3; B.mosquito(g, p4.hx + 2.2 * r * p4.f + 0.5 * r * sin(u * 5), p4.hy - 0.4 * r + 0.4 * r * cos(u * 7), 0.75 * r, t, 0.2 * sin(u * 3)); }] });
  X.key(c3, c4, 'mosquito', (t) => { const r = p4.r, u = t - c3, x = p4.hx + 2.2 * r * p4.f + 0.5 * r * sin(u * 5), y = p4.hy - 0.4 * r + 0.4 * r * cos(u * 7); return [x - 0.5 * r, y - 0.5 * r, x + 0.4 * r, y + 0.45 * r]; });
  // ---------- V5 [board] "a mosquito bites him on the ankle.": it lands above his sock, bites on 'bites', a pink bump rises ----------
  X.whip(c4, { zoom: 0.16 });
  X.board(B.biteBoard, c4, c5, { label: '5 board: the mosquito bites his ankle', bg: '#F28A5A', diagram: false, o: { skin: SKH, biteAt: w(2, 'bites') - c4, offAt: w(2, 'ankle') - c4 + 0.25 }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 560, 1000, 1.08]], false) });
  // ---------- V6 "All night in bed, he scratches it until it bleeds." (bed_teen_s_dark): night, the same knee-up scratching, harder; a tiny red dot on 'bleeds' ----------
  const BD = 'bed_teen_s_dark', o6 = { sp: 19, ex: 'pain' }, q6 = sit(BD, { p: X.place(BD, 'seat', 'hero', 'scratch257', { seated: 1, ...o6 }, 0.25, -1, { by: 'hip' }), act: 'scratch257', o: { seated: 1, ...o6 } }), p6 = q6.p, z6 = X.headZ(p6, 360);
  const tB = w(3, 'bleeds');
  X.whip(c5, { dx: -150 });
  X.shot(BD, c5, c6, { label: '6 all night in bed he scratches until it bleeds', so: { night: 1 }, cam: X.KC(c5, [[c5, p6.hx + 0.7 * p6.r * p6.f, p6.hy + 380 / z6, z6 * 0.96], [c6, p6.hx + 0.8 * p6.r * p6.f, p6.hy + 380 / (z6 * 1.06), z6 * 1.06]]),
    people: [X.who('me', p6, [[c5 - 0.5, 'scratch257', q6.o]])] });
  X.tops(c5, c6, [biteAt(p6, 'scratch257', q6.o, c5 - 0.5, () => 1, (t) => ss((t - tB) / 0.25)), (g, tl, v, t) => { const h = X.jointAt(p6, 'scratch257', t - c5 + 0.5, q6.o, 'Hd'), r = p6.rh || p6.r; glow(g, h[0], h[1] - 2.2 * r, 1.2 * r, 'rgba(120,140,255,0.8)', 0.12); }]);
  X.key(c5, c6, 'bite', biteKey(p6, 'scratch257', q6.o, c5 - 0.5));
  // ---------- V7 [board] "Germs from under his fingernails slip into the": macro skin, the nail scrapes, germs ride under it and slide into the scratch on 'slip' ----------
  X.whip(c6, { zoom: 0.16 });
  X.board(B.germBoard, c6, c7, { label: '7 board: germs under the nail slip into the scratch', bg: '#C88A62', o: { skin: SKH, germAt: w(4, 'Germs') - c6, dropAt: w(4, 'slip') - c6 - 0.05 }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 1060, 1.1]], false) });
  // ---------- V8 "tiny cut." (bed_teen_s_dark, the other side, closer on the ankle): still scratching, the scratch glows red ----------
  const o8 = { sp: 13, ex: 'tired' }, q8 = sit(BD, { p: X.place(BD, 'seat', 'hero', 'scratch257', { seated: 1, ...o8 }, 0.25, 1, { by: 'hip' }), act: 'scratch257', o: { seated: 1, ...o8 } }), p8 = q8.p, z8 = X.headZ(p8, 300);
  X.whip(c7, { dx: 150 });
  X.shot(BD, c7, c8, { label: '8 the tiny cut glows (still scratching, other side)', so: { night: 1 }, cam: X.KC(c7, [[c7, p8.hx + 0.9 * p8.r, p8.hy + 520 / z8, z8 * 0.97], [c8, p8.hx + 0.9 * p8.r, p8.hy + 520 / (z8 * 1.05), z8 * 1.05]]),
    people: [X.who('me', p8, [[c7 - 1, 'scratch257', q8.o]])] });
  X.tops(c7, c8, [biteAt(p8, 'scratch257', q8.o, c7 - 1, () => 1, () => 1), (g, tl, v, t) => { const K = X.jointAt(p8, 'scratch257', t - c7 + 1, q8.o, 'KF'), A = X.jointAt(p8, 'scratch257', t - c7 + 1, q8.o, 'AF'); B.glowSpot(g, lerp(K[0], A[0], 0.92), lerp(K[1], A[1], 0.92), 0.8 * p8.r, t, 1); }]);
  X.key(c7, c8, 'bite', biteKey(p8, 'scratch257', q8.o, c7 - 1));
  // ---------- V9 "By morning, his lower leg is swollen up and" (bath_s, morning): on the toilet lid, pant leg rolled up, the shin puffs up on 'swollen' ----------
  const BT = 'bath_s', o9 = { at: w(5, 'swollen') - c8 }, q9 = seated(BT, 'loHip', 'hero', 'leg257', o9, -1), p9 = q9.p, z9 = X.headZ(p9, 330), tSw = w(5, 'swollen');
  const legAt = (t) => [X.jointAt(p9, 'leg257', t - c8, q9.o, 'KF'), X.jointAt(p9, 'leg257', t - c8, q9.o, 'AF')];
  X.whip(c8, { dx: -150 });
  X.shot(BT, c8, c9, { label: '9 by morning his lower leg swells up (bathroom)', cam: X.KC(c8, [[c8, p9.hx - 0.6 * p9.r, p9.hy + 330 / z9, z9 * 0.97], [c9, p9.hx - 0.6 * p9.r, p9.hy + 330 / (z9 * 1.05), z9 * 1.05]]),
    people: [X.who('me', p9, [[c8, 'leg257', q9.o]])] });
  X.tops(c8, c9, [(g, tl, v, t) => { const [K, A] = legAt(t), r = p9.rh || p9.r; B.shin(g, K, A, r, 0.2 + 0.8 * ss((t - tSw + 0.1) / 0.5), SKH, t, 0, CAST.hero.pants); }]);
  X.key(c8, c9, 'shin', (t) => { const [K, A] = legAt(t), r = p9.rh || p9.r; return [min(K[0], A[0]) - 0.5 * r, min(K[1], A[1]) - 0.5 * r, max(K[0], A[0]) + 0.5 * r, max(K[1], A[1]) + 0.3 * r]; });
  // ---------- V10 [board] "hot to the touch.": heat waves off the puffy shin; a fingertip touches it and jerks back ----------
  X.whip(c9, { zoom: 0.16 });
  X.board(B.hotBoard, c9, c10, { label: '10 board: hot to the touch', bg: '#F4E9DC', diagram: false, o: { skin: SKH, touchAt: w(5, 'touch') - c9 - 0.15 }, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 1000, 1.07]], false) });
  // ---------- V11 "He tries to walk to the kitchen," (living_b): hobbling past the couch, wincing, a hand out for the wall ----------
  const LB = 'living_b', p11 = standOn(X, LB, 'behind', 'hero', 'limp257', {}, 1), z11 = X.headZ(p11, 380), hip11 = X.jointAt(p11, 'limp257', 0, {}, 'H')[1] + 0.3 * p11.r;
  X.whip(c10, { dx: 150 });
  X.shot(LB, c10, c11, { label: '11 he tries to walk to the kitchen (limping)', cam: X.KC(c10, [[c10, p11.hx + 0.2 * p11.r, p11.hy + 1.3 * p11.r, z11 * 0.97], [c11, p11.hx + 0.3 * p11.r, p11.hy + 1.25 * p11.r, z11 * 1.04]]),
    people: [X.who('me', p11, [[c10 - 0.3, 'limp257', {}]], { clipBelow: hip11 })], fore: [layer(LB, 'couch')] });
  // ---------- V12 "and the pain drops him to the floor." (kitchen_w): wobbling, the leg gives on 'drops', down on 'floor' (shake) ----------
  const KW = 'kitchen_w', SPOT = [-0.6, 0.087, -0.9], tDr = w(6, 'drops'), tFl = w(6, 'floor'), FA = { at: tFl - 0.6 - c11 }, p12 = X.place(KW, [SPOT[0], 0.71, SPOT[2]], 'hero', 'fall257', FA, HM, 1, { by: 'hip' }), z12 = X.headZ(p12, 300);
  const lie = (p, act, o, tt) => { const Q = ['Hd', 'S', 'H', 'KF', 'AF', 'AB', 'CF', 'CB'].map((n) => X.jointAt(p, act, tt, o, n)), h = Q[0], xs = Q.map((q) => q[0]).concat([h[0] - 1.1 * p.r, h[0] + 1.1 * p.r]), ys = Q.map((q) => q[1]).concat([h[1] - 1.1 * p.r, h[1] + 1.1 * p.r]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys);
    return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, z: min(X.headZ(p, 310), 1040 / (x1 - x0)) }; }, m12 = lie(p12, 'fall257', FA, 3);
  X.shake(tFl + 0.04, 24, 0.4);
  X.whip(c11, { dx: -150 });
  X.shot(KW, c11, c12, { label: '12 the pain drops him to the floor', cam: X.KC(c11, [[c11, (p12.chest[0] + m12.cx) / 2, p12.chest[1] + 0.6 * p12.r, z12 * 0.95], [tFl, m12.cx, (p12.chest[1] + m12.cy) / 2, m12.z * 0.92], [c12, m12.cx, m12.cy, m12.z * 0.94]]),
    people: [X.who('me', p12, [[c11, 'fall257', FA]])] });
  // ---------- V13 "In the ER," (er2_w): the doctor, reading the chart, nods (another subject between the kitchen and the IV bed) ----------
  const oD13 = { up: 9 }, hD13 = jW(pD, 'doc257', oD13, c12);
  X.whip(c12, { dx: 150 });
  X.shot(EW, c12, c13, { label: '13 in the ER (the doctor reads the chart)', cam: X.KC(c12, [[c12, pD.hx - 0.4 * pD.r, pD.hy + 1.0 * pD.r, zW * 0.95], [c13, pD.hx - 0.4 * pD.r, pD.hy + 0.95 * pD.r, zW * 1.02]]),
    people: [X.who('doc', pD, [[c12, 'doc257', oD13]], { clipBelow: pD.hy + 3.45 * pD.r })], fore: [layer(EW, 'mid'), (g, tl, v, t) => { const h = hD13(t); B.clipboard(g, h[0], h[1] - 0.42 * sC, sC, t); }] });
  X.key(c12, c13, 'clipboard', (t) => { const h = hD13(t); return [h[0] - 0.4 * sC, h[1] - 0.95 * sC, h[0] + 0.4 * sC, h[1] + 0.1 * sC]; });
  // ---------- V14 "he gets antibiotics through a needle in his arm." (er2_a): propped up, the IV tube runs from the bag to the tape + needle on his forearm ----------
  const EA = 'er2_a', oA = { ex: 'tired' }, pA = propped(EA, 'hero', 'bedUp257', oA, 1, 1.7), zA = X.headZ(pA, 400); sit(EA, { p: pA, act: 'bedUp257', o: oA });
  const hA = jW(pA, 'bedUp257', oA, c13), sI = 1.1 * pA.r, ivTop = [pA.hx + 1.75 * pA.r, pA.hy - 0.7 * pA.r], tN = w(7, 'needle');
  X.whip(c13, { dx: -150 });
  X.shot(EA, c13, c14, { label: '14 antibiotics through a needle in his arm (IV)', cam: X.KC(c13, [[c13, pA.hx + 0.1 * pA.r, pA.hy + 1.4 * pA.r, zA * 0.95], [c14, pA.hx + 0.2 * pA.r, pA.hy + 1.35 * pA.r, zA * 1.04]]),
    people: [{ ...X.who('me', pA, [[c13, 'bedUp257', oA]], { clipBelow: pA.hy + 3.3 * pA.r }), yaw: 0.5 }],
    fore: [layer(EA, 'blanket'), layer(EA, 'rails'), (g, tl, v, t) => { g.save(); g.strokeStyle = '#9AA4B4'; g.lineWidth = 0.09 * pA.r; g.beginPath(); g.moveTo(ivTop[0], ivTop[1] - 0.95 * sI); g.lineTo(ivTop[0], ivTop[1] - 4 * pA.r); g.stroke(); g.restore(); ivBag(g, ivTop[0], ivTop[1], sI, t);
      const h = hA(t), e = [h[0] - 0.25 * pA.r * pA.f, h[1] - 0.1 * pA.r]; tube(g, [[ivTop[0], ivTop[1]], [ivTop[0], ivTop[1] + 2.5 * pA.r], [h[0] - 1.5 * pA.r, h[1] - 0.6 * pA.r], e], pA.r);
      const k = ss((t - tN + 0.1) / 0.25); g.save(); g.translate(e[0], e[1]); g.fillStyle = INK; g.fillRect(-0.3 * pA.r, -0.22 * pA.r, 0.6 * pA.r, 0.44 * pA.r); g.fillStyle = '#FFFFFF'; g.fillRect(-0.26 * pA.r, -0.18 * pA.r, 0.52 * pA.r, 0.36 * pA.r);
      if (k > 0) glow(g, 0, 0, 0.7 * pA.r, 'rgba(255,255,255,0.95)', 0.5 * k * (1 - ss((t - tN - 0.4) / 0.4))); g.restore(); }] });
  X.key(c13, c14, 'ivbag', () => [ivTop[0] - 0.4 * sI, ivTop[1] - 0.95 * sI, ivTop[0] + 0.4 * sI, ivTop[1] + 0.1 * sI]);
  // ---------- V15 [board] "Next summer,": a blazing sun over the backyard fence, the thermometer rises ----------
  X.whip(c14, { zoom: 0.16 });
  X.board(B.summerBoard, c14, c15, { label: '15 board: next summer (blazing sun)', bg: '#6FC6F5', diagram: false, cam: X.KC(c14, [[c14, 540, 960, 1.0], [c15, 540, 940, 1.07]], false) });
  // ---------- V16 THE GAG, HARD CUT (music stops) "he sits in the backyard in a winter coat," (yard_a, day): orange puffy jacket, hat, scarf, sweat beading ----------
  const YA = 'yard_a', q16 = seated(YA, 'tblHip', 'heroW', 'hot257', {}), p16 = q16.p, z16 = X.headZ(p16, 390);
  const winter = (p, act, o, t0, kS) => (g, tl, v, t) => { const P = X.jointAt(p, act, t - t0, o, 'S'), H = X.jointAt(p, act, t - t0, o, 'Hd'), r = p.rh || p.r; B.scarf(g, [P[0] - 0.05 * r * p.f, P[1] + 0.12 * r], r, p.f, t);
    sweatDrops(g, H[0], H[1], r, t - t0, 4, kS(t)); glow(g, H[0], H[1] + 0.1 * r, 0.8 * r, 'rgba(255,60,50,0.9)', 0.18 * kS(t)); };
  X.shot(YA, c15, c16, { label: '16 gag: he sits in the backyard in a winter coat', cam: X.KC(c15, [[c15, p16.hx + 0.2 * p16.r, p16.hy + 1.3 * p16.r, z16 * 1.0], [c16, p16.hx + 0.2 * p16.r, p16.hy + 1.25 * p16.r, z16 * 1.05]]),
    people: [X.who('me', p16, [[c15, 'hot257', q16.o]])], fore: [layer(YA, 'patio')] });
  X.tops(c15, c16, [winter(p16, 'hot257', q16.o, c15, () => 0.6)]);
  // ---------- V17 "sweating, while his friends eat burgers." (yard_a two-shot): a friend nearer (main subject) bites a burger, he pours sweat, a 2nd friend eats too ----------
  const hip = pt(YA, 'tblHip'), m = ppm(YA, 'tblHip'), r0 = p16.r;
  const oF1 = { bites: [w(8, 'eat') + 0.1 - c16] }, oF2 = { bites: [w(8, 'burgers') + 0.15 - c16] };
  const qF1 = seated(YA, [hip[0] - 2.55 * r0, hip[1] + 0.25 * r0, m * 1.08], 'fr1', 'eat257', oF1, 1), pF1 = qF1.p;
  const qH = seated(YA, 'tblHip', 'heroW', 'hot257', { noFan: 1 }, -1), pH = qH.p;
  const qF2 = seated(YA, [hip[0] + 2.35 * r0, hip[1] - 0.2 * r0, m * 0.92], 'fr2', 'eat257', oF2, -1), pF2 = qF2.p;
  const z17 = X.headZ(pH, 270), cx17 = (pF1.hx + pF2.hx) / 2, cy17 = pH.hy + 1.15 * pH.r;
  const bur = (p, o, kb) => (g, tl, v, t) => { const h = X.jointAt(p, 'eat257', t - c16, o, 'CF'), s = 1.1 * p.r; g.save(); g.translate(h[0] - 0.25 * s * p.f, h[1] - 0.12 * s); g.scale(p.f < 0 ? 1 : -1, 1); B.burger(g, 0, 0, s, kb(t)); g.restore(); };
  X.whip(c16, { dx: 150 });
  X.shot(YA, c16, END, { label: '17 sweating while his friends eat burgers (two-shot)', cam: X.KC(c16, [[c16, cx17, cy17, z17 * 0.99], [END, cx17, cy17 - 10, z17 * 1.03]]),
    people: [X.who('f1', pF1, [[c16, 'eat257', qF1.o]]), X.who('me', pH, [[c16, 'hot257', qH.o]]), X.who('f2', pF2, [[c16, 'eat257', qF2.o]])],
    fore: [layer(YA, 'patio'), bur(pF1, qF1.o, (t) => (t > c16 + oF1.bites[0] ? 1 : 0)), bur(pF2, qF2.o, (t) => (t > c16 + oF2.bites[0] ? 1 : 0))] });
  X.tops(c16, END, [winter(pH, 'hot257', qH.o, c16, (t) => 0.6 + 0.4 * ss((t - w(8, 'sweating')) / 0.3))]);
  X.key(c16, END, 'burger', (t) => { const h = X.jointAt(pF1, 'eat257', t - c16, qF1.o, 'CF'), s = 1.1 * pF1.r, cx = h[0] - 0.25 * s * pF1.f, cy = h[1] - 0.12 * s; return [cx - 0.55 * s, cy - 0.45 * s, cx + 0.55 * s, cy + 0.4 * s]; });
  // ---------- plates: the ER alarm glow + seats ----------
  const alarm = (ang) => (g, tl, v, so, t) => { (SE[ang] || []).forEach((f) => f()); const M = pt(ang, 'monitor'); if (so.alarm && M) glow(g, M[0], M[1], 300, 'rgba(255,40,40,0.9)', 0.3 + 0.3 * (sin(t * 12) > 0 ? 1 : 0)); };
  for (const a of ANG) regPlate(a, /^er2_/.test(a) ? alarm(a) : () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['scratched', 'bug', 'bite', 'er.', 'backyard,', 'mosquito', 'ankle.', 'night', 'scratches', 'bleeds.', 'germs', 'fingernails', 'cut.', 'morning,', 'swollen', 'hot', 'kitchen,', 'pain', 'floor.', 'antibiotics', 'needle', 'summer,', 'winter', 'coat,', 'sweating,', 'burgers.'],
    yAt: (t) => (t > c8 - 0.05 && t < c9 + 0.05 ? 1720 : 1480) });
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(c1 + 0.1, 'beep', -14); X.sf(c1 + 0.5, 'beep', -14); X.sf(c6 - 0.1, 'whoosh', -12);
  X.sf(w(2, 'bites') + 0.05, 'squish', -16); X.sf(tFl + 0.02, 'thump', -10); X.sf(w(5, 'touch') - 0.1, 'sizzle', -16); X.sf(c15, 'lowhit', -9);
  return X.done({ music: { t0: 0, t1: c15 }, beds: [[0, c1, 'room'], [c1, c3, 'ward']] });
}
