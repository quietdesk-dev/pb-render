// kit/wide/v3l240.js (W2o 12-18): s240 "What If You Picked Your Nose Too Much", from spec-skeleton.js (U1) + the v3l237 / v3l216 / v3l242 patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s240-SHOTLIST.md. Real look: hero guyB (blonde quiff) in a green tee; mom girlD (female cast); nurse nurseA; ER doctor docA; same skin everywhere.
// Library sets only (no bus / gym plate: frame 0 = class, picture day = a code-drawn backdrop + stool painted over clinic_a). Orbit living_orb. Boards in kit/lib/boards240.js.
// Blood stays light + cartoon (thin drips, pink-red tissues). The picking hand = the index finger BELOW the nostril from the side (face 3/4, yaw 0.9): outside the eye zone.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, carDriver, carRider, standOn, clockHands, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf } from './people.js';
import * as B from '../lib/boards240.js';
const ANG = ['class_a', 'clinic_a', 'living_orb', 'kitchen2_i', 'class_b', 'bath_m', 'clinic_w', 'clinic_c', 'er2_w', 'er2_a', 'car_d', 'car_ps'];
const X = await S0('s240-picked-nose-bleeding', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyB, kind: 'tee', top: '#3FB86A', pants: '#2A2E5A' };
CAST.mom = { ...REAL_CAST.girlD, skin: REAL_CAST.guyB.skin, top: '#8A4FC8' };   // 12-18 family ruling: his skin + blonde hair (a bun, a purple jacket: clearly her, not him)
CAST.nurse = { ...REAL_CAST.nurseA };
CAST.doc = { ...REAL_CAST.docA };
// ---- acts (hands from the shoulder; the near hand travels on an arc in front of the chest, never over the eyes) ----
// nose240 {m: 'pick'|'pinch'|'catch'|'rest', at, seated, dangle, down, ex, shockAt}: the front hand rises from the side to just under the nose:
//   pick = the index finger points up at the nostril (small wiggle), pinch = a fist at the nose tip (the tissue is drawn by the spec), catch = palm under the nose
ACTIONS.nose240 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated, dangle: o.dangle }), m = o.m || 'pick';
  P.head += (o.down || 0) + 0.025 * sin(t * 2.3) + (m === 'pick' ? 0.02 * sin(t * 11) : 0); const S = shoulderOf(P), Hd = headOf(P), up = (o.at == null ? 1 : ss((t - o.at) / 0.35)) * (1 - ss((t - (o.until ?? 99)) / 0.35)), arc = sin(PI * up), R = [S[0] + 24, S[1] + 62];
  const T = m === 'pick' ? [Hd[0] + 15, Hd[1] + 15] : m === 'pinch' ? [Hd[0] + 15, Hd[1] + 15 + 0.8 * sin(t * 4)] : m === 'catch' ? [Hd[0] + 25, Hd[1] + 31] : R;
  const ang = m === 'pick' ? 1.6 : m === 'pinch' ? 1.6 : m === 'catch' ? 1.3 : 1.1;
  reach(P, 'F', [lerp(R[0], T[0], up) + 22 * arc, lerp(R[1], T[1], up)], lerp(1.1, ang, up)); P.hF = up > 0.5 ? (m === 'pick' ? 'point' : m === 'pinch' ? 'fist' : m === 'catch' ? 'palm' : 'open') : 'open';
  reach(P, 'B', [S[0] + 18, S[1] + 64], 0.2); P.ex = t > (o.shockAt ?? 99) ? 'shocked' : o.ex || (m === 'pick' ? 'focus' : 'worried'); P.mouth = t > (o.shockAt ?? 99) ? 0.45 : 0.06; return P; };
// desk240 {at}: at the desk he bows his head over his worksheet, both hands flat on the desk; at `at` the eyes go wide
ACTIONS.desk240 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - (o.at ?? 0.5)) / 0.2);
  P.head += 0.22 + 0.03 * sin(t * 2) - 0.06 * k; P.lean += 0.06; reach(P, 'F', [S[0] + 40, S[1] + 52], 0.2); reach(P, 'B', [S[0] + 30, S[1] + 56], 0.2); P.hF = P.hB = 'palm';
  P.ex = k > 0.4 ? 'shocked' : 'focus'; P.mouth = 0.4 * k; return P; };
// bedUp240 {ex, painAt}: PROPPED UP in the ER bed (boss 12-18 bed rule, as bedUp242): shoulders + both arms above the blanket, hands on his belly; a wince at painAt
ACTIONS.bedUp240 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), br = sin(t * 2.2), pk = o.painAt == null ? 0 : max(0, sin(cl((t - o.painAt) / 0.7) * PI));
  P.lean += -0.06 + 0.02 * br - 0.05 * pk; P.head += 0.05 + 0.03 * sin(t * 1.7) - 0.12 * pk; reach(P, 'F', [S[0] + 26, S[1] + 64 + 2 * br], 1.0); reach(P, 'B', [S[0] + 18, S[1] + 66 + 2 * br], 1.0); P.hF = P.hB = 'palm';
  P.ex = pk > 0.2 ? 'pain' : o.ex || 'worried'; P.mouth = 0.05 + 0.3 * pk; return P; };
// offer240 {}: the nurse on her stool leans in a little and holds a fresh tissue out toward him (palm up, the tissue drawn by the spec)
ACTIONS.offer240 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }), S = shoulderOf(P), k = ss((t - 0.1) / 0.4);
  P.lean += 0.06 * k + 0.02 * sin(t * 2); reach(P, 'F', [S[0] + lerp(24, 56, k), S[1] + lerp(62, 30, k) + 3 * sin(t * 3)], lerp(1.1, 0.4, k)); P.hF = 'palm'; reach(P, 'B', [S[0] + 20, S[1] + 62], 0.2);
  P.ex = 'worried'; P.mouth = 0.3 * max(0, sin(t * 9)) * (1 - ss((t - 0.9) / 0.2)); return P; };
// grin240 {flashAt}: picture day: on the stool, a stiff forced grin; the flash makes him blink; hands on his knees
ACTIONS.grin240 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1, swing: 0.02 }), S = shoulderOf(P), fl = ss((t - (o.flashAt ?? 1)) / 0.08) * (1 - ss((t - (o.flashAt ?? 1) - 0.25) / 0.15));
  P.head += -0.04 + 0.02 * sin(t * 3); P.lean += 0.02 * sin(t * 2.5); reach(P, 'F', [S[0] + 34, S[1] + 62], 0.3); reach(P, 'B', [S[0] + 28, S[1] + 64], 0.3);
  P.ex = fl > 0.3 ? 'tired' : 'grin'; P.mouth = 0.3; P.lookCam = 0.6; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  // the nostril in plate px (the real.js head: nose on the face line c = 11 |yaw|, turned with lean + head, mirrored by f)
  const NOSE = (p, act, o, t0, yaw) => (t) => { const tl = t - t0, P = ACTIONS[act](tl, o), H = X.jointAt(p, act, tl, o, 'Hd'), ha = P.lean + P.head, y = abs(yaw), sg = yaw < 0 ? -1 : 1, hk = (CAST[p.who] || {}).hk || 0.86;
    const lx = sg * (11 * y + 1 + y) * hk, ly = 10.5 * hk; return [H[0] + p.f * p.sc * (lx * cos(ha) - ly * sin(ha)), H[1] + p.sc * (lx * sin(ha) + ly * cos(ha))]; };
  const dripAt = (p, act, o, t0, yaw, k) => (g, tl, v, t) => { const N = NOSE(p, act, o, t0, yaw)(t); B.drip(g, N[0], N[1], 0.55 * p.r, p.r / 60, k(t)); };
  const tissueAt = (p, act, o, t0, yaw, k) => (g, tl, v, t) => { const N = NOSE(p, act, o, t0, yaw)(t); B.redTissue(g, N[0] + p.f * 0.12 * p.r, N[1] + 0.12 * p.r, p.r / 48, 0.6 * k(t), 0.3 * p.f); };
  const YW = 0.9;   // the 3/4 face for every nose beat (the nose on the face edge, the hand under it)
  // ---- word times (exact cloud words) ----
  const c1 = w(1, "wouldn't") - 0.05, c2 = w(1, 'why') - 0.05, c3 = w(2, 'dry') - 0.05, c4 = w(3, 'scrapes') - 0.05, c5 = w(3, 'front') - 0.05, c6 = w(4, 'In') - 0.05, c7 = w(4, 'dripping') - 0.05;
  const c8 = w(5, 'He') - 0.05, c9 = w(5, 'soaks') - 0.05, c10 = w(6, 'Thirty') - 0.05, c11 = w(6, "it's") - 0.05, c12 = w(7, 'In') - 0.05, c13 = w(7, 'finds') - 0.05, c14 = w(7, 'tiny') - 0.05;
  const c15 = w(8, 'He') - 0.05, c16 = w(8, 'stuffed') - 0.05,   // run 3 fix: car_ps < 1.5 s (SUBJECT MOTION v2 saw no event in the 1.77 s profile, runs 1 + 2)
    tGag = w(9, 'The') - 0.05, tPic = w(9, 'picture');
  // ---------- V1 FRAME 0: class_a, at his desk he picks his nose (the finger already there, wiggling); a red drip starts ----------
  const CA = 'class_a', o1 = { m: 'pick', seated: 1 }, T1 = -0.6, p1 = X.place(CA, desk(CA), 'hero', 'nose240', o1, 0.25, 1), z1 = X.headZ(p1, 400), clipA = pt(CA, 'deskTop')[1] + 30; sit(CA, { p: p1, act: 'nose240', o: o1 });
  X.shot(CA, 0, c1, { label: '1 he picks his nose in class (frame 0)', cam: X.KC(0, [[0, p1.hx + 0.3 * p1.r, p1.hy + 130 / z1, z1 * 0.96], [c1, p1.hx + 0.3 * p1.r, p1.hy + 130 / (z1 * 1.06), z1 * 1.06]]),
    people: [{ ...X.who('me', p1, [[T1, 'nose240', o1]], { clipBelow: clipA }), yaw: YW }], fore: [layer(CA, 'mid')] });
  X.tops(0, c1, [dripAt(p1, 'nose240', o1, T1, YW, (t) => 0.3 + 0.7 * ss((t - 0.5) / 0.8))]);
  // ---------- V2 "wouldn't stop bleeding" flash-forward: the nurse's office exam table (clinic_a), a red tissue at his nose, red tissues piled beside him ----------
  const KA = 'clinic_a', o2 = { m: 'pinch', dangle: 1, ex: 'worried' }, q2 = seated(KA, 'patHip', 'hero', 'nose240', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 340), tbl = pt(KA, 'tableTop');
  X.whip(c1, { dx: 150 });
  X.shot(KA, c1, c2, { label: "2 it wouldn't stop bleeding (flash-forward)", cam: X.KC(c1, [[c1, p2.hx - 0.4 * p2.r, p2.hy + 1.9 * p2.r, z2 * 0.97], [c2, p2.hx - 0.4 * p2.r, p2.hy + 1.85 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'nose240', q2.o]]), yaw: YW }], fore: [(g) => { for (let i = 0; i < 4; i++) B.redTissue(g, p2.hx - (1.3 + 0.55 * i) * p2.r, tbl[1] - 0.15 * p2.r - 0.12 * p2.r * (i % 2), p2.r / 55, 0.45, i); }] });
  X.tops(c1, c2, [tissueAt(p2, 'nose240', q2.o, c1 - 1, YW, (t) => 0.5 + 0.5 * ss((t - c1) / 1.2))]);
  // ---------- V3 [board] "It's winter, the air is dry": the frosty window + the humidity dial sinks into DRY (after 3.0 s) ----------
  X.whip(c2, { zoom: 0.16 });
  X.board(B.winterBoard, c2, c3, { label: '3 board: winter, the air is dry', bg: '#8EC5F2', diagram: false, cam: X.KC(c2, [[c2, 540, 960, 1.0], [c3, 540, 980, 1.06]], false) });
  // ---------- V4 ORBIT "and he keeps picking his nose": home on the couch, picking; the camera travels 56 deg around him ----------
  const LO = 'living_orb', OR = X.orbit(LO, c3, c4, { yaw0: 0.75 }), o4 = { m: 'pick' }, q4 = seated(LO, 'couchHip2', 'hero', 'nose240', o4), p4 = q4.p, z4 = X.headZ(p4, 400);
  X.whip(c3, { dx: -150 });
  X.shot(LO, c3, c4, { label: '4 orbit: he keeps picking (couch)', so: OR.so, cam: X.KC(c3, [[c3, p4.hx + 0.3 * p4.r, p4.hy + 1.6 * p4.r, z4 * 0.97], [c4, p4.hx + 0.4 * p4.r, p4.hy + 1.7 * p4.r, z4 * 1.02]]),
    people: [{ ...X.who('me', p4, [[c3 - 0.8, 'nose240', q4.o]], { clipBelow: p4.hy + 3.2 * p4.r }), yawAt: OR.yawAt }] });
  // ---------- V5 [board] "scrapes the tiny blood vessels right inside the": the nose cutaway, the nail scrapes, one vessel tears ----------
  X.whip(c4, { zoom: 0.16 });
  X.board(B.noseBoard, c4, c5, { label: '5 board: the nail scrapes the tiny vessels', bg: '#F7A7B0', o: { mode: 'scrape', tearAt: w(3, 'vessels') - c4 }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 990, 1.07]], false) });
  // ---------- V6 "front of his nose.": the kitchen island in the morning, he touches under his nose; a drip runs ----------
  const KI = 'kitchen2_i', o6 = { m: 'pinch', at: 0.15 }, p6 = X.place(KI, [-1.5, 1.45, -1.62], 'hero', 'nose240', o6, 0.25, 1), z6 = X.headZ(p6, 400), clipI = pt(KI, 'islandBack')[1] - 4;
  X.whip(c5, { dx: 150 });
  X.shot(KI, c5, c6, { label: '6 a drip from the front of his nose (kitchen)', cam: X.KC(c5, [[c5, p6.hx - 0.6 * p6.r, p6.hy + 1.5 * p6.r, z6 * 0.97], [c6, p6.hx - 0.6 * p6.r, p6.hy + 1.45 * p6.r, z6 * 1.05]]),
    people: [{ ...X.who('me', p6, [[c5, 'nose240', o6]], { clipBelow: clipI }), yaw: YW }], fore: [layer(KI, 'island')] });
  X.tops(c5, c6, [dripAt(p6, 'nose240', o6, c5, YW, (t) => ss((t - c5 - 0.1) / 0.7))]);
  // ---------- V7 "In math class, blood starts": class_b (3/4 right) at his desk, the hand comes up under his nose, a drip ----------
  const CB = 'class_b', o7 = { m: 'pinch', at: w(4, 'blood') - c6 - 0.3, seated: 1, shockAt: w(4, 'blood') - c6 }, p7 = X.place(CB, desk(CB, 'head', 2240), 'hero', 'nose240', o7, 0.25, 1), z7 = X.headZ(p7, 370); sit(CB, { p: p7, act: 'nose240', o: o7 });
  X.whip(c6, { dx: -150 });
  X.shot(CB, c6, c7, { label: '7 in math class, blood starts', cam: X.KC(c6, [[c6, p7.hx + 0.2 * p7.r, p7.hy + 140 / z7, z7 * 0.97], [c7, p7.hx + 0.2 * p7.r, p7.hy + 140 / (z7 * 1.05), z7 * 1.05]]),
    people: [{ ...X.who('me', p7, [[c6, 'nose240', o7]], { clipBelow: 2240 + 30 }), yaw: YW }], fore: [layer(CB, 'mid')] });
  X.tops(c6, c7, [dripAt(p7, 'nose240', o7, c6, YW, (t) => ss((t - w(4, 'blood')) / 0.5))]);
  // ---------- V8 "dripping onto his paper.": class_a, bowed over his worksheet; red drops fall and land on it ----------
  const p8 = X.place(CA, desk(CA), 'hero', 'desk240', {}, 0.25, 1), WX = p8.hx + 0.35 * p8.r, WY = clipA + 0.7 * p8.r, WW = 2.6 * p8.r, z8 = 1080 / (1.35 * WW), cy8 = WY - 0.55 * WW, top8 = cy8 - 960 / z8;
  const DT = [w(4, 'dripping') + 0.05, w(4, 'onto') - 0.05, w(4, 'his') + 0.05, w(4, 'paper') + 0.05, w(4, 'paper') + 0.4, w(4, 'paper') + 0.75], DX = [0.18, 0.26, 0.1, 0.3, 0.05, 0.22];
  X.whip(c7, { dx: 150 });
  X.shot(CA, c7, c8, { label: '8 insert: drops land on his math worksheet', so: { pov: true }, cam: X.KC(c7, [[c7, WX, cy8, z8 * 0.97], [c8, WX, cy8 + 0.05 * WW, z8 * 1.06]]),
    fore: [layer(CA, 'mid'), (g, tl, v, t) => { B.worksheet(g, WX, WY, WW, DT.filter((d) => t > d + 0.3).length, t);
      DT.forEach((d, i) => B.fallDrop(g, WX + DX[i] * WW, top8 - 20, WY - (0.55 - 0.03 * i) * 0.36 * WW, WW / 120, (t - d) / 0.3)); }] });
  X.key(c7, c8, 'paper', () => [WX - WW / 2, WY - 0.36 * WW, WX + WW / 2, WY]);
  // ---------- V9 "He pinches his nose, but the blood": the bathroom mirror, he pinches with a tissue (it reddens) ----------
  const BM = 'bath_m', o9 = { m: 'pinch', at: w(5, 'pinches') - c8 - 0.25 }, p9 = standOn(X, BM, 'mir', 'hero', 'nose240', o9, 1), z9 = X.headZ(p9, 430);
  X.whip(c8, { dx: -150 });
  X.shot(BM, c8, c9, { label: '9 he pinches his nose (bathroom mirror)', cam: X.KC(c8, [[c8, p9.hx, p9.hy + (960 - 860) / z9, z9 * 0.97], [c9, p9.hx, p9.hy + (960 - 860) / (z9 * 1.05), z9 * 1.05]]),
    people: [{ ...X.who('me', p9, [[c8, 'nose240', o9]]), yaw: YW }], fore: [layer(BM, 'vanity')] });
  X.tops(c8 + o9.at + 0.3, c9, [tissueAt(p9, 'nose240', o9, c8, YW, (t) => ss((t - w(5, 'blood')) / 0.5))]);
  // ---------- V10 [board] "soaks through tissue after tissue.": tissue after tissue goes red and drops into the trash can ----------
  X.whip(c9, { zoom: 0.16 });
  X.board(B.tissueBoard, c9, c10, { label: '10 board: tissue after tissue', bg: '#8FD8E8', diagram: false, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 980, 1.06]], false) });
  // ---------- V11 "Thirty minutes": the nurse's office wide (clinic_w), him + the nurse, the wall clock spins 30 minutes ----------
  const KW = 'clinic_w', o11 = { m: 'pinch', dangle: 1 }, q11 = seated(KW, 'patHip', 'hero', 'nose240', o11, 1), q11n = seated(KW, 'docHip', 'nurse', 'offer240', { dangle: 1 }, -1);
  const pW = q11.p, pWn = q11n.p, x0 = pt(KW, 'roll')[0] - 40, x1 = pWn.hx + 1.3 * pWn.r, zW = 1040 / (x1 - x0), cyW = (pW.hy + pWn.hy) / 2 + 140 / zW, CKW = pt(KW, 'clock'), RcW = 0.13 * ppm(KW, 'clock');
  X.whip(c10, { dx: 150 });
  X.shot(KW, c10, c11, { label: "11 thirty minutes (the nurse's office, the clock spins)", so: { clk: [c10, c11] }, cam: X.KC(c10, [[c10, (x0 + x1) / 2, cyW, zW * 0.98], [c11, (x0 + x1) / 2, cyW, zW * 1.03]]),
    people: [{ ...X.who('me', pW, [[c10 - 1, 'nose240', q11.o]]), yaw: YW }, X.who('nurse', pWn, [[c10, 'offer240', q11n.o]])] });
  X.tops(c10, c11, [tissueAt(pW, 'nose240', q11.o, c10 - 1, YW, () => 1)]);
  // ---------- V12 "later, it's still pouring.": the two-shot (clinic_c), the nurse holds out a fresh tissue, his is soaked ----------
  const KC2 = 'clinic_c', o12 = { m: 'pinch', dangle: 1, ex: 'scared' }, q12 = seated(KC2, 'patHip', 'hero', 'nose240', o12, 1), q12n = seated(KC2, 'docHip', 'nurse', 'offer240', { dangle: 1 }, -1), pC = q12.p, pCn = q12n.p;
  const zC = min(X.headZ(pC, 290), 1000 / (abs(pCn.hx - pC.hx) + 4.2 * pC.r)), cxC = (pC.hx + pCn.hx) / 2, cyC = (pC.hy + pCn.hy) / 2 + 1.0 * pC.r;
  X.whip(c11, { dx: -150 });
  X.shot(KC2, c11, c12, { label: "12 it's still pouring (the nurse, a fresh tissue)", cam: X.KC(c11, [[c11, cxC, cyC, zC * 0.97], [c12, cxC, cyC, zC * 1.04]]),
    people: [{ ...X.who('me', pC, [[c11 - 1, 'nose240', q12.o]]), yaw: YW }, X.who('nurse', pCn, [[c11 - 0.2, 'offer240', q12n.o]])],
    fore: [(g, tl, v, t) => { const h = X.jointAt(pCn, 'offer240', t - c11 + 0.2, q12n.o, 'CF'); B.redTissue(g, h[0], h[1] - 0.15 * pCn.r, pCn.r / 55, 0, 0.2); }] });
  X.tops(c11, c12, [tissueAt(pC, 'nose240', q12.o, c11 - 1, YW, () => 1), dripAt(pC, 'nose240', q12.o, c11 - 1, YW, (t) => 0.4 + 0.6 * ss((t - c11 - 0.2) / 0.6))]);
  // ---------- V13 "the ER, a doctor": er2_w, he sits propped up in the bed, the doctor stands straight beside him and points a penlight ----------
  const propped = (ang, who, act, o, f = 1, dy = 1.05) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  const EW = 'er2_w', oW = { ex: 'worried' }, pW0 = X.place(EW, 'head', 'hero', 'bedUp240', oW, 0.25, 1), pE = propped(EW, 'hero', 'bedUp240', oW), pD = X.place(EW, [pW0.hx - 2.7 * pW0.r, pW0.hy - 2.6 * pW0.r, ppm(EW, 'head') * 0.95], 'doc', 'calmWatch', { ex: 'focus' }, 0.25, 1);
  sit(EW, { p: pE, act: 'bedUp240', o: oW });
  const zE = min(X.headZ(pE, 330), 1080 / (abs(pE.hx - pD.hx) + 3.4 * pE.r)), cxE = (pE.hx + pD.hx) / 2, cyE = (pE.hy + pD.hy) / 2 + 1.3 * pE.r, clipEm = pt(EW, 'bedEdge')[1];
  X.whip(c12, { dx: 150 });
  X.shot(EW, c12, c13, { label: '13 the ER: a doctor checks his nose', cam: X.KC(c12, [[c12, cxE, cyE, zE * 0.95], [c13, cxE, cyE - 0.1 * pE.r, zE * 1.04]]),
    people: [X.who('doc', pD, [[c12 - 0.3, 'calmWatch', { ex: 'focus' }]], { clipBelow: clipEm }), { ...X.who('me', pE, [[c12 - 1, 'bedUp240', oW]], { clipBelow: pE.hy + 3.3 * pE.r }), front: true, yaw: YW }], fore: [layer(EW, 'mid')] });
  // ---------- V14 [board] "finds the broken vessel and seals it with a": the cautery stick touches the torn vessel, a tiny spark, it seals ----------
  X.whip(c13, { zoom: 0.16 });
  X.board(B.noseBoard, c13, c14, { label: '14 board: a tiny burn seals the vessel', bg: '#F7A7B0', o: { mode: 'seal', touchAt: w(7, 'seals') - c13 }, cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 940, 1.07]], false) });
  // ---------- V15 "tiny burn.": er2_a, propped up, he winces at the sting ----------
  const EA = 'er2_a', oA = { ex: 'worried', painAt: w(7, 'burn') - c14 - 0.15 }, pA = propped(EA, 'hero', 'bedUp240', oA), zA = X.headZ(pA, 400); sit(EA, { p: pA, act: 'bedUp240', o: oA });
  X.whip(c14, { dx: -150 });
  X.shot(EA, c14, c15, { label: '15 the tiny burn stings', cam: X.KC(c14, [[c14, pA.hx - 0.3 * pA.r, pA.hy + 1.6 * pA.r, zA * 0.95], [c15, pA.hx - 0.2 * pA.r, pA.hy + 1.5 * pA.r, zA * 1.04]]),
    people: [{ ...X.who('me', pA, [[c14, 'bedUp240', oA]], { clipBelow: pA.hy + 3.3 * pA.r }), yaw: YW }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V16 "He goes home with": mom drives (car_d), a quick glance over at him ----------
  const CD = 'car_d', q16 = sit(CD, carDriver(X, CD, 'mom', -1, { steer: 0.06, ex: 'worried' })), p16 = q16.p, z16 = X.headZ(p16, 400);
  X.whip(c15, { dx: 150 });
  X.shot(CD, c15, c16, { label: '16 mom drives him home', cam: X.KC(c15, [[c15, p16.hx, p16.hy + 0.15 * p16.r, z16 * 0.96], [c16, p16.hx, p16.hy + 0.1 * p16.r, z16 * 1.04]]),
    people: [{ ...X.who('mom', p16, [[c15 - 1, q16.act, q16.o]]), yawAt: (tl) => lerp(0.15, 0.85, ss((tl - 0.3) / 0.3)) }], fore: [layer(CD, 'dash')] });
  // ---------- V17 "gauze stuffed up his nose.": his profile in the passenger seat (car_ps), the gauze plug sticking out ----------
  const CP = 'car_ps', o17 = { m: 'pinch', at: 1.2, until: 2.0, ex: 'tired' }, q17 = sit(CP, carRider(X, CP, 'hero', -1, 'nose240', o17)), p17 = q17.p, z17 = X.headZ(p17, 420);
  X.whip(c16, { dx: -150 });
  X.shot(CP, c16, tGag, { label: '17 gauze stuffed up his nose (car profile)', cam: X.KC(c16, [[c16, p17.hx + 0.9 * p17.r * p17.f, p17.hy + 1.4 * p17.r, z17 * 0.97], [tGag, p17.hx + 0.85 * p17.r * p17.f, p17.hy + 1.35 * p17.r, z17 * 1.06]]),
    people: [{ ...X.who('me', p17, [[c16 - 1, 'nose240', q17.o]]), yaw: YW }], fore: [layer(CP, 'console')] });
  X.tops(c16, tGag, [(g, tl, v, t) => { const N = NOSE(p17, 'nose240', q17.o, c16 - 1, YW)(t); B.gauzePlug(g, N[0], N[1], p17.f, p17.r / 32); }]);
  // ---------- V18 THE GAG (hard cut, music stops): picture day: the mottled blue backdrop, the stool, the PICTURE DAY banner; a forced grin + the gauze; FLASH ----------
  const oG = { flashAt: tPic - tGag + 0.1 }, qG = seated(KA, 'patHip', 'hero', 'grin240', oG, 1), pG = qG.p, zG = X.headZ(pG, 360), hipG = X.jointAt(pG, 'grin240', 0, oG, 'H')[1];
  X.shot(KA, tGag, END, { label: '18 gag: school picture day with gauze', so: { picday: 1 }, cam: X.KC(tGag, [[tGag, pG.hx, pG.hy + 1.6 * pG.r, zG * 0.95], [END, pG.hx, pG.hy + 1.5 * pG.r, zG * 1.03]]),
    people: [{ ...X.who('me', pG, [[tGag, 'grin240', qG.o]]), yaw: 0.35 }], fore: [(g, tl, v, t) => B.flash(g, pG.hx - 3 * pG.r, pG.hy - 1.5 * pG.r, 6 * pG.r, t > tPic + 0.1 ? 1 - ss((t - tPic - 0.1) / 0.45) : 0)] });
  X.tops(tGag, END, [(g, tl, v, t) => { const N = NOSE(pG, 'grin240', oG, tGag, 0.35)(t); B.gauzePlug(g, N[0], N[1], pG.f, pG.r / 36); }]);
  // ---------- plates: seats, the clinic clock, the picture-day set ----------
  regPlate(KA, (g, tl, v, so, t) => { (SE[KA] || []).forEach((f) => f()); if (so.picday) B.picDay(g, pG.hx, pG.hy, pG.r, hipG, t); });
  regPlate(KW, (g, tl, v, so, t) => { (SE[KW] || []).forEach((f) => f()); if (so.clk) clockHands(g, CKW, RcW, 10 * 60 + 30 * ss((t - so.clk[0]) / (so.clk[1] - so.clk[0]))); });
  for (const a of ANG) if (a !== KA && a !== KW) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  const lowCap = (t) => (t >= c7 && t < c8) || (t >= c2 && t < c3) || (t >= c4 && t < c5) || (t >= c9 && t < c10) || (t >= c13 && t < c14);
  X.caps({ em: ['picked', 'nose', 'bleeding', 'winter', 'dry', 'picking', 'nail', 'vessels', 'math', 'blood', 'paper', 'pinches', 'tissue', 'thirty', 'pouring', 'ER', 'burn', 'gauze', 'picture'], yAt: (t) => (lowCap(t) ? 1700 : 1400) });
  X.sf(c1 - 0.1, 'whoosh', -11); X.sf(c3 - 0.1, 'whoosh', -12); X.sf(w(3, 'vessels') + 0.05, 'crack', -16);
  X.sf(c7 + 0.45, 'tick', -16); X.sf(c7 + 0.75, 'tick', -16); X.sf(c9 - 0.1, 'whoosh', -12);
  for (let i = 0; i < 3; i++) X.sf(c10 + 0.1 + i * 0.25, 'tick', -18); X.sf(c12 + 0.2, 'beep', -16); X.sf(w(7, 'seals') + 0.03, 'zap', -12); X.sf(w(7, 'burn'), 'strain', -14);
  X.sf(tGag, 'lowhit', -8); X.sf(tPic + 0.1, 'pop', -10);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c12, c15, 'ward']] });
}
