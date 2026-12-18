// kit/wide/v3l270.js (W4f 12-18): s270 "What If You Punched a Table Too Hard". From kit/lib/spec-skeleton.js (U1) + the proven patterns of v3l269
// (clinic_c flash-forward cast, clinic_a doctor + lightbox, car_p rider, class_a teacher, class_orb desk), v3l264 (kitchen_b seat), v3l266 (car_d mom, clinic_w patHip), v3l206p (living_orb).
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s270-SHOTLIST.md. Real look: hero = guyE's face (s5 skin, black buzz, no goatee) in a mustard tee;
// mom = girlA (s5 skin + black hair = family, bun + glasses, adult size); teacher = girlD + glasses (adult, not family); doctor = docB.
// The hurt hand is always his FRONT hand (F): the slam, the swelling, the splint. No pose repeats back to back (seated shots are split by boards / other people).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf } from './people.js';
import * as B from '../lib/boards270.js';
import { cast, puff } from '../lib/boards269.js';
import { forearm, fist } from '../lib/boards264.js';
const ANG = ['kitchen_b', 'clinic_c', 'kitchen_w', 'living_orb', 'car_d', 'car_p', 'clinic_a', 'clinic_w', 'class_a', 'class_orb'];
const X = await S0('s270-punched-table-broke-hand', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = REAL_CAST.guyE;
CAST.hero = { ...HE, beard: undefined, kind: 'tee', top: '#F2B233', pants: '#2F4C82' };   // never change skin for a gag
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: HE.hairCol, hair: 'bun', glasses: '#5A3A2A', blush: 0, kind: 'sweater', top: '#2E9E8A', pants: '#3A3F5A', s: 1.02 };
CAST.teach = { ...REAL_CAST.girlD, glasses: '#2A2A30', kind: 'blazer', top: '#C8305A', inner: '#F6E7D8', pants: '#2A2E3A', s: 1.0 };
CAST.doc = { ...REAL_CAST.docB };
const lowB = (P, dx = 14) => { const S = shoulderOf(P); reach(P, 'B', [S[0] + dx, S[1] + 56], 0.2); };
// slam270 {at, ty}: seated at the table; the front fist up in front of him, down on the table at o.at (fist on the surface, ty = table y in rig units), then he clutches it
ACTIONS.slam270 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), at = o.at ?? 0.6, ty = o.ty ?? S[1] + 70, dn = ss((t - at + 0.14) / 0.14), cu = ss((t - at - 0.3) / 0.35), b = sin(t * 3);
  const up = [S[0] + 52, S[1] - 6 - 10 * ss(t / 0.4)], hit = [S[0] + 58, ty - 4], hold = [S[0] + 34, S[1] + 40 + 2 * sin(t * 9)];
  const T = cu > 0 ? [lerp(hit[0], hold[0], cu), lerp(hit[1], hold[1], cu)] : [lerp(up[0], hit[0], dn), lerp(up[1], hit[1], dn)]; reach(P, 'F', T, lerp(-0.4, 0.6, dn)); P.hF = 'fist';
  reach(P, 'B', cu > 0 ? [lerp(S[0] + 22, S[0] + 30, cu), lerp(ty - 2, S[1] + 50, cu)] : [S[0] + 22, ty - 2], 1.3); P.hB = cu > 0.5 ? 'palm' : 'open';
  P.lean += 0.06 * dn + 0.05 * b * cu; P.head = 0.05 + 0.08 * dn - 0.1 * cu + 0.03 * b; P.ex = t < at + 0.15 ? 'angry' : 'pain'; P.mouth = t < at + 0.15 ? 0.25 : 0.5 + 0.1 * sin(t * 8); return P; };
// type270 {ty}: seated at the laptop, both hands tap the keys (behind the lid), eyes down, hopeful
ACTIONS.type270 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), ty = o.ty ?? S[1] + 60; reach(P, 'F', [S[0] + 44, ty - 6 - 5 * max(0, sin(t * 17))], 1.3); P.hF = 'open';
  reach(P, 'B', [S[0] + 34, ty - 6 - 5 * max(0, sin(t * 17 + 1.7))], 1.3); P.hB = 'open'; P.head = 0.2 + 0.02 * sin(t * 2); P.ex = 'focus'; P.mouth = 0.1; return P; };
// castUp270: standing, the splinted front forearm held up across his chest, a sorry little shrug
ACTIONS.castUp270 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), b = sin(t * 3), k = ss((t - 0.15) / 0.45); reach(P, 'F', [S[0] + lerp(22, 34, k), S[1] + lerp(56, 6, k) + 3 * b], lerp(0.3, -0.5, k)); P.hF = 'fist'; lowB(P);
  P.head = 0.06 + 0.03 * b + 0.07 * sin(t * 6) * ss((t - 0.8) / 0.3); P.lean += 0.03 * sin(t * 2.5); P.ex = 'sad'; P.mouth = 0.05; return P; };
// swell270: seated on the couch, the front hand up at shoulder height (palm toward him), the back hand under that wrist; a worried stare, a wince
ACTIONS.swell270 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), up = ss((t - 0.1) / 0.4), tr = 3 * sin(t * 23) * up; reach(P, 'F', [S[0] + lerp(26, 42, up) + tr, S[1] + lerp(56, 16, up)], lerp(0.3, -0.4, up)); P.hF = 'open';
  reach(P, 'B', [S[0] + lerp(16, 32, up), S[1] + lerp(56, 36, up)], 1.2); P.hB = 'palm'; P.head = 0.12 + 0.03 * sin(t * 2); P.ex = t > 1.2 ? 'scared' : 'worried'; P.mouth = 0.1 + 0.2 * ss((t - 1.2) / 0.4); return P; };
// hold270: seated in the car, the hurt front hand held up at his chest (keep it high), the back hand cups the elbow; a wince
ACTIONS.hold270 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); reach(P, 'F', [S[0] + 30, S[1] + 18 + 2 * sin(t * 5)], -0.2); P.hF = 'open';
  reach(P, 'B', [S[0] + 24, S[1] + 46], 1.4); P.hB = 'palm'; P.head = 0.08 + 0.03 * sin(t * 4); P.ex = 'pain'; P.mouth = 0.2; return P; };
// point270 {tgt}: the doctor, standing, the front hand points out at the lightbox, calm nod
ACTIONS.point270 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), T = o.tgt || [S[0] + 60, S[1]], k = ss(t / 0.35); reach(P, 'F', [lerp(S[0] + 30, T[0], k), lerp(S[1] + 50, T[1], k)], lerp(0.3, 1.6, k)); P.hF = 'point';
  lowB(P); P.head = -0.04 + 0.03 * sin(t * 3); P.ex = 'neutral'; P.mouth = 0.15 + 0.2 * abs(sin(t * 8)); return P; };
// fixed270: seated on the exam table, the splinted front arm low on his lap, the back fist pumps up once at his side, relieved grin
ACTIONS.fixed270 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss((t - 0.15) / 0.3); reach(P, 'F', [S[0] + 28, S[1] + 50], 1.3); P.hF = 'fist';
  reach(P, 'B', [S[0] + lerp(18, 30, k), S[1] + lerp(54, 6, k) + 3 * sin(t * 7) * k], lerp(1.2, -1.2, k)); P.hB = 'fist'; P.head = -0.02 + 0.03 * sin(t * 3); P.ex = 'happy'; P.mouth = 0.3; return P; };
// sorry270: the teacher, standing, palms pressed together at her chest, a sheepish tilt
ACTIONS.sorry270 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), b = sin(t * 4); reach(P, 'F', [S[0] + 30, S[1] + 34 + 2 * b], 0.9); P.hF = 'palm'; reach(P, 'B', [S[0] + 26, S[1] + 36 + 2 * b], 0.9); P.hB = 'palm';
  P.head = 0.1 + 0.06 * sin(t * 2.2); P.lean += 0.04; P.ex = 'sad'; P.mouth = 0.15 + 0.25 * abs(sin(t * 7)); return P; };
// gotB270 {at}: seated at his desk, the splint arm on the desk, the back hand holds the paper up out in front; jaw drops at o.at
ACTIONS.gotB270 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), k = ss((t - (o.at ?? 1)) / 0.2); P.lean += 0.04; reach(P, 'F', [S[0] + 30, S[1] + 60], 1.5); P.hF = 'fist';
  reach(P, 'B', [S[0] + 46, S[1] + 26 + 2 * sin(t * 3)], -0.2); P.hB = 'grip'; P.head = 0.04 - 0.08 * k; P.ex = k > 0.5 ? 'shocked' : 'worried'; P.mouth = 0.1 + 0.5 * k; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const rigY = (p, Y) => (Y - p.y) / p.sc;
  // armOver: redraw a whole arm (shoulder S -> elbow E -> hand H) on top: skin upper arm with the tee's short sleeve, forearm, fist (a hand on a table top / a held paper stays attached)
  const armOver = (g, S, E, H, r, fk = 1.25) => { forearm(g, S, E, r, HE.skin); g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.4 * r; const M = [lerp(S[0], E[0], 0.4), lerp(S[1], E[1], 0.4)]; g.beginPath(); g.moveTo(S[0], S[1]); g.lineTo(M[0], M[1]); g.stroke(); g.strokeStyle = CAST.hero.top; g.lineWidth = 0.33 * r; g.stroke(); g.restore(); forearm(g, E, H, r, HE.skin); fist(g, H[0], H[1], r * fk, HE.skin); };
  const castOn = (p, act, o, t0) => (g, a, b, t) => { const E = X.jointAt(p, act, t - t0, o, 'EF'), H = X.jointAt(p, act, t - t0, o, 'CF'); cast(g, E, H, p.r, 1); };
  // ---- word times (exact cloud words) ----
  const tPun = w(1, 'punched') + 0.07, c1 = w(1, 'he') - 0.05, c2 = w(2, 'At') - 0.05, c3 = w(2, 'and') - 0.05, tF = w(2, 'F'), c4 = w(3, 'His') - 0.05, tSlam = w(3, 'slams') + 0.06, c5 = w(3, 'behind') - 0.05, tCrk = w(3, 'cracks');
  const c6 = w(4, 'By') - 0.05, c7 = w(4, 'looks') - 0.05, tSunk = w(4, 'sunk'), c8 = w(5, 'His') - 0.05, c9 = w(5, 'him') - 0.05, c10 = w(6, 'An') - 0.05, c11 = w(6, 'bent') - 0.05, tPins = w(7, 'pins');
  const c12 = w(7, 'hold') - 0.05, c13 = w(8, 'Back') - 0.05, tGag = w(8, 'She') - 0.05, c15 = w(8, 'wrong') - 0.05, tB = w(8, 'B');
  // ---------- V1 FRAME 0 "This guy punched a table so hard," (kitchen_b, seated at the table): the fist comes down on 'punched', the plate + milk jump, he clutches it ----------
  const KB = 'kitchen_b', tbK = pt(KB, 'table')[1], p0 = X.place(KB, 'seatHip', 'hero', 'calmWatch', { seated: 1 }, 0.25, 1, { by: 'hip' }), O1 = { at: tPun, ty: rigY(p0, tbK - 0.3 * p0.r) };
  const q1 = seated(KB, 'seatHip', 'hero', 'slam270', O1, 1), p1 = q1.p, z1 = X.headZ(p1, 420), H1 = X.jointAt(p1, 'slam270', tPun + 0.02, q1.o, 'CF'), jmp = (t, at) => max(0, sin(cl((t - at) / 0.32) * PI));
  X.shot(KB, 0, c1, { label: '1 he punches the kitchen table (frame 0)', cam: X.KC(0, [[0, p1.hx + 0.7 * p1.r, p1.hy + 1.5 * p1.r, z1 * 0.97], [c1, p1.hx + 0.7 * p1.r, p1.hy + 1.4 * p1.r, z1 * 1.06]]),
    people: [{ ...X.who('me', p1, [[0, 'slam270', q1.o]]), yaw: 0.3 }], fore: [layer(KB, 'mid'), (g, tl, v, t) => { B.plateSet(g, H1[0] + 0.8 * p1.r, tbK - 0.05 * p1.r, p1.r / 190, jmp(t, tPun)); B.laptopBack(g, p1.hx - 1.0 * p1.r, tbK - 0.05 * p1.r, 1.2 * p1.r, t, 0.15 * p1.r * jmp(t, tPun)); }] });
  X.tops(0, c1, [(g, a, b, t) => { const S = X.jointAt(p1, 'slam270', t, q1.o, 'S'), E = X.jointAt(p1, 'slam270', t, q1.o, 'EF'), H = X.jointAt(p1, 'slam270', t, q1.o, 'CF'); armOver(g, S, E, H, p1.r); }, (g, a, b, t) => { const k = ss((t - tPun) / 0.06) * (1 - ss((t - tPun - 0.3) / 0.3)); if (k > 0) glow(g, H1[0], H1[1], 1.1 * p1.r, 'rgba(255,230,120,0.95)', 0.7 * k); }]);
  X.shake(tPun + 0.02, 20, 0.3);
  // ---------- V2 "he broke his hand. Here's why." (clinic_c flash-forward): standing, the lime splint held up, sorry face ----------
  const CC = 'clinic_c', p2 = X.place(CC, [900, 1330, ppm(CC, 'docHead')], 'hero', 'castUp270', {}, 0.25, 1), z2 = X.headZ(p2, 420);
  X.whip(c1, { dx: 150 });
  X.shot(CC, c1, c2, { label: '2 broke his hand: the splint (flash-forward)', cam: X.KC(c1, [[c1, p2.hx + 0.4 * p2.r, p2.hy + 1.4 * p2.r, z2 * 0.97], [c2, p2.hx + 0.4 * p2.r, p2.hy + 1.35 * p2.r, z2 * 1.05]]),
    people: [{ ...X.who('me', p2, [[c1, 'castUp270', {}]], { clipBelow: p2.hy + 4.2 * p2.r }), yaw: 0.4 }] });
  X.tops(c1, c2, [castOn(p2, 'castUp270', {}, c1)]);
  // ---------- V3 "At the kitchen table, he checks his grade online" (kitchen_w, the front-right wide, seated at the laptop) ----------
  const KW = 'kitchen_w', tbW = pt(KW, 'table')[1], p3a = X.place(KW, 'seatHip', 'hero', 'calmWatch', { seated: 1 }, 0.25, 1, { by: 'hip' }), O3 = { ty: rigY(p3a, tbW - 0.35 * p3a.r) };
  const q3 = seated(KW, 'seatHip', 'hero', 'type270', O3, 1), p3 = q3.p, z3 = X.headZ(p3, 340);
  X.whip(c2, { dx: -150 });
  X.shot(KW, c2, c3, { label: '3 at the kitchen table he checks his grade (laptop)', cam: X.KC(c2, [[c2, p3.hx + 0.2 * p3.r, p3.hy + 1.6 * p3.r, z3 * 0.97], [c3, p3.hx + 0.2 * p3.r, p3.hy + 1.5 * p3.r, z3 * 1.06]]),
    people: [{ ...X.who('me', p3, [[c2, 'type270', q3.o]]), yaw: 0.2 }], fore: [layer(KW, 'mid'), (g, tl, v, t) => B.laptopBack(g, p3.hx + 0.35 * p3.r, tbW - 0.1 * p3.r, 1.6 * p3.r, t)] });
  X.key(c2, c3, 'laptop', () => [p3.hx - 0.4 * p3.r, tbW - 1.05 * p3.r, p3.hx + 1.1 * p3.r, tbW]);
  // ---------- V4 [board] "and sees a big F." (the laptop screen: the page loads, a red F stamps in on 'F') ----------
  X.whip(c3, { zoom: 0.16 });
  X.board(B.gradeBoard, c3, c4, { label: '4 board: his grade is a big F', bg: '#F2A23A', diagram: false, o: { stamp: tF - c3 }, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 940, 1.06]], false) });
  // ---------- V5 "His fist slams down," (kitchen_b low insert on the table, nobody): his forearm + fist come down on 'slams', the plate + laptop jump ----------
  const zI = z1 * 1.9, F5 = [H1[0], tbK - 0.3 * p1.r], E5 = [F5[0] - 1.0 * p1.r, F5[1] - 3.4 * p1.r], fistAt = (t) => { const k = ss((t - tSlam + 0.16) / 0.16), up = [F5[0] - 0.3 * p1.r, F5[1] - 1.7 * p1.r]; return [lerp(up[0], F5[0], k), lerp(up[1], F5[1], k)]; };
  X.whip(c4, { dx: 150 });
  X.shot(KB, c4, c5, { label: '5 his fist slams down (table insert)', cam: X.KC(c4, [[c4, F5[0] + 0.4 * p1.r, F5[1] - 0.6 * p1.r, zI * 0.96], [c5, F5[0] + 0.4 * p1.r, F5[1] - 0.5 * p1.r, zI * 1.04]]), people: [],
    fore: [layer(KB, 'mid'), (g, tl, v, t) => { const j = jmp(t, tSlam); B.plateSet(g, F5[0] + 1.3 * p1.r, tbK - 0.05 * p1.r, p1.r / 190, j); const H = fistAt(t); forearm(g, E5, H, p1.r * 0.95, HE.skin); fist(g, H[0], H[1], p1.r * 2.0, HE.skin);
      const k = ss((t - tSlam) / 0.05) * (1 - ss((t - tSlam - 0.3) / 0.3)); if (k > 0) glow(g, F5[0], F5[1], 1.0 * p1.r, 'rgba(255,230,120,0.95)', 0.7 * k); }] });
  X.key(c4, c5, 'fist', (t) => { const H = fistAt(t ?? c4), s = 0.4 * p1.r; return [H[0] - s, H[1] - s, H[0] + s, H[1] + s]; });
  X.shake(tSlam + 0.01, 22, 0.35);
  // ---------- V6 [board] "and the bone behind his pinky knuckle cracks." (the X-ray hand: the 5th metacarpal cracks on 'cracks', red ring) ----------
  X.whip(c5, { zoom: 0.16 });
  X.board(B.xrayBoard, c5, c6, { label: '6 board: the bone behind his pinky knuckle cracks', bg: '#2A3AA8', o: { mode: 'crack', crack: tCrk - c5 }, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 990, 1.06]], false) });
  // ---------- V7 ORBIT "By dinner, his hand is swollen," (living_orb): on the couch, the hand up, puffing red; the camera travels round him ----------
  const LO = 'living_orb', OR = X.orbit(LO, c6, c7, { yaw0: 0.15 }), q7 = seated(LO, 'couchHip2', 'hero', 'swell270', {}), p7 = q7.p, z7 = X.headZ(p7, 400);
  X.whip(c6, { dx: -150 });
  X.shot(LO, c6, c7, { label: '7 orbit: by dinner his hand is swollen', so: OR.so, cam: X.KC(c6, [[c6, p7.hx + 0.4 * p7.r, p7.hy + 1.4 * p7.r, z7 * 0.97], [c7, p7.hx + 0.4 * p7.r, p7.hy + 1.5 * p7.r, z7 * 1.02]]),
    people: [{ ...X.who('me', p7, [[c6, 'swell270', q7.o]], { clipBelow: p7.hy + 3.2 * p7.r }), yawAt: OR.yawAt }] });
  X.tops(c6, c7, [(g, a, b, t) => { const W = X.jointAt(p7, 'swell270', t - c6, q7.o, 'CF'); puff(g, W[0], W[1], 0.3 * p7.r, 0.4 + 0.6 * ss((t - c6 - 0.4) / 0.8), t); }]);
  // ---------- V8 [board] "and that knuckle looks sunk in." (close on the fist: the pinky knuckle sinks) ----------
  X.whip(c7, { zoom: 0.16 });
  X.board(B.knuckBoard, c7, c8, { label: '8 board: the knuckle looks sunk in', bg: '#6A3AC8', diagram: false, o: { skin: HE.skin, sink: tSunk - c7 }, cam: X.KC(c7, [[c7, 540, 960, 1.0], [c8, 540, 930, 1.06]], false) });
  // ---------- V9 "His mom drives" (car_d): mom at the wheel, eyes on the road ----------
  const CDd = 'car_d', qD = sit(CDd, carDriver(X, CDd, 'mom', -1, { steer: 0.1 })), pD9 = qD.p, zD9 = X.headZ(pD9, 420);
  X.whip(c8, { dx: 150 });
  X.shot(CDd, c8, c9, { label: '9 his mom drives', cam: X.KC(c8, [[c8, pD9.hx, pD9.hy + 0.25 * pD9.r, zD9 * 0.97], [c9, pD9.hx, pD9.hy + 0.2 * pD9.r, zD9 * 1.05]]),
    people: [X.who('mom', pD9, [[c8 - 1, qD.act, qD.o]])], fore: [layer(CDd, 'dash')] });
  // ---------- V10 "him to the ER." (car_p, passenger): he holds the hurt hand up at his chest, a wince ----------
  const CP = 'car_p', q10 = sit(CP, carRider(X, CP, 'hero', -1, 'hold270', {})), p10 = q10.p, z10 = X.headZ(p10, 420);
  X.whip(c9, { dx: -150 });
  X.shot(CP, c9, c10, { label: '10 to the ER: he holds his hand up', cam: X.KC(c9, [[c9, p10.hx, p10.hy + 0.45 * p10.r, z10 * 0.97], [c10, p10.hx, p10.hy + 0.4 * p10.r, z10 * 1.05]]),
    people: [X.who('me', p10, [[c9 - 0.5, 'hold270', q10.o]])], fore: [layer(CP, 'dash')] });
  X.tops(c9, c10, [(g, a, b, t) => { const W = X.jointAt(p10, 'hold270', t - c9 + 0.5, q10.o, 'CF'); puff(g, W[0], W[1], 0.28 * p10.r, 0.8, t); }]);
  // ---------- V11 "An X-ray shows the bone is broken" (clinic_a): the doctor, standing, points at the hand X-ray on the lightbox ----------
  const CA = 'clinic_a', pD0 = X.place(CA, [1080, 1380, ppm(CA, 'docHead')], 'doc', 'point270', {}, 0.25, -1), LB = [pD0.hx - 2.9 * pD0.r, pD0.hy + 0.1 * pD0.r], LW = 2.0 * pD0.r, LH = 2.4 * pD0.r;
  const PT = { tgt: [(LB[0] + 0.55 * LW - pD0.x) / (pD0.sc * pD0.f), (LB[1] + 0.0 * LH - pD0.y) / pD0.sc] }, pD = X.place(CA, [1080, 1380, ppm(CA, 'docHead')], 'doc', 'point270', PT, 0.25, -1), zD = X.headZ(pD, 380);
  const cxD = (LB[0] - LW / 2 + pD.hx + 1.4 * pD.r) / 2, cyD = pD.hy + 0.9 * pD.r, zDD = min(zD, 1080 / (pD.hx + 1.6 * pD.r - LB[0] + LW / 2 + 60));
  X.whip(c10, { dx: 150 });
  X.shot(CA, c10, c11, { label: '11 an X-ray shows the bone is broken (the doctor points)', so: { under: (g, tl, v, t) => B.xrayBox(g, LB[0] - LW / 2, LB[1] - LH / 2, LW, LH, t - c10) },
    cam: X.KC(c10, [[c10, cxD, cyD, zDD * 0.97], [c11, cxD, cyD - 6, zDD * 1.04]]), people: [{ ...X.who('doc', pD, [[c10, 'point270', PT]], { clipBelow: pD.hy + 4.0 * pD.r }), yaw: -0.4 }] });
  X.key(c10, c11, 'xray', () => [LB[0] - LW / 2, LB[1] - LH / 2, LB[0] + LW / 2, LB[1] + LH / 2]);
  // ---------- V12 [board] "and bent. Surgeons put in metal pins to" (the X-ray: bent + red ring; on 'pins' two pins slide in and it straightens) ----------
  X.whip(c11, { zoom: 0.16 });
  X.board(B.xrayBoard, c11, c12, { label: '12 board: broken and bent, then metal pins hold it', bg: '#2A3AA8', o: { mode: 'pins', pins: tPins - c11 }, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 540, 930, 1.06]], false) });
  // ---------- V13 "hold it straight." (clinic_w, seated on the exam table): the splint on, a relieved fist pump with the other hand ----------
  const CW = 'clinic_w', q13 = seated(CW, 'patHip', 'hero', 'fixed270', { dangle: 1 }, 1), p13 = q13.p, z13 = X.headZ(p13, 420);
  X.whip(c12, { dx: -150 });
  X.shot(CW, c12, c13, { label: '13 the splint holds it straight (fist pump)', cam: X.KC(c12, [[c12, p13.hx + 0.3 * p13.r, p13.hy + 1.5 * p13.r, z13 * 0.97], [c13, p13.hx + 0.3 * p13.r, p13.hy + 1.45 * p13.r, z13 * 1.04]]),
    people: [{ ...X.who('me', p13, [[c12, 'fixed270', q13.o]]), yaw: 0.3 }] });
  X.tops(c12, c13, [castOn(p13, 'fixed270', q13.o, c12)]);
  // ---------- V14 "Back at school, his teacher says sorry." (class_a): the teacher, standing, palms together, sheepish ----------
  const CL = 'class_a', pT = X.place(CL, 'head', 'teach', 'sorry270', {}, 0.25, -1), zT = X.headZ(pT, 420);
  X.whip(c13, { dx: 150 });
  X.shot(CL, c13, tGag, { label: '14 back at school his teacher says sorry', cam: X.KC(c13, [[c13, pT.hx - 0.3 * pT.r, pT.hy + 1.1 * pT.r, zT * 0.97], [tGag, pT.hx - 0.3 * pT.r, pT.hy + 1.05 * pT.r, zT * 1.04]]),
    people: [{ ...X.who('teach', pT, [[c13, 'sorry270', {}]], { clipBelow: pt(CL, 'deskTop')[1] + 30 }), yaw: 0.4 }], fore: [layer(CL, 'mid')] });
  // ---------- V15 THE GAG, HARD CUT (music stops) "She typed his grade in wrong." (board: her gradebook: his F circled, struck through, TYPO!) ----------
  X.board(B.bookBoard, tGag, c15, { label: '15 gag board: she typed his grade in wrong', bg: '#2AB88A', diagram: false, o: { circ: 0.15, fix: w(8, 'typed') - tGag + 0.35 }, cam: X.KC(tGag, [[tGag, 540, 960, 1.0], [c15, 540, 930, 1.06]], false) });
  // ---------- V16 "He got a B." (class_orb, a slow turn round him at his desk): he holds up the paper, a big red B; the splint on the desk; his jaw drops ----------
  const CO = 'class_orb', desk = (ang) => { const m = ppm(ang, 'head'); return [pt(ang, 'head')[0], pt(ang, 'deskTop')[1] - 0.4 * m, m]; };
  const OR16 = X.orbit(CO, c15, END, { yaw0: 0.15, u: (x) => 0.35 + 0.3 * ss(x) }), o16 = { seated: 1, at: tB - c15 - 0.1 }, p16 = X.place(CO, desk(CO), 'hero', 'gotB270', o16, 0.25, 1), z16 = X.headZ(p16, 430); sit(CO, { p: p16, act: 'gotB270', o: o16 });
  const pap = (t) => { const h = X.jointAt(p16, 'gotB270', t - c15, o16, 'CB'), r = p16.r; return [h[0] + 0.42 * r, h[1] - 0.6 * r, h]; };
  X.whip(c15, { dx: 150 });
  X.shot(CO, c15, END, { label: '16 he got a B (the paper, the splint)', so: OR16.so, cam: X.KC(c15, [[c15, p16.hx + 0.5 * p16.r, p16.hy + 1.0 * p16.r, z16 * 0.98], [END, p16.hx + 0.5 * p16.r, p16.hy + 0.95 * p16.r, z16 * 1.04]]),
    people: [{ ...X.who('me', p16, [[c15, 'gotB270', o16]], { clipBelow: 2012 }), yawAt: OR16.yawAt }] });
  X.tops(c15, END, [castOn(p16, 'gotB270', o16, c15), (g, a, b, t) => { const P = pap(t); const tt = t - c15, S = X.jointAt(p16, 'gotB270', tt, o16, 'S'), E = X.jointAt(p16, 'gotB270', tt, o16, 'EB'); armOver(g, S, E, P[2], p16.r, 1.2); B.gradePaper(g, P[0], P[1], 1.15 * p16.r, 0.06 * sin(t * 3), t, ss((t - tB + 0.05) / 0.3)); fist(g, P[2][0], P[2][1], p16.r * 1.2, HE.skin); }]);
  X.key(c15, END, 'paper', (t) => { const P = pap(t ?? c15), r = p16.r; return [P[0] - 0.6 * r, P[1] - 0.75 * r, P[0] + 0.6 * r, P[1] + 0.75 * r]; });
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done: <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['punched', 'table', 'broke', 'hand', 'kitchen', 'grade', 'big', 'f', 'fist', 'slams', 'bone', 'pinky', 'knuckle', 'cracks', 'swollen', 'sunk', 'mom', 'er', 'x-ray', 'broken', 'bent', 'metal', 'pins', 'straight', 'sorry', 'wrong', 'b'], yAt: () => 1480 });
  X.sf(tPun + 0.02, 'thump', -7); X.sf(c1 - 0.1, 'whoosh', -12); X.sf(tF + 0.02, 'pop', -12); X.sf(tSlam + 0.01, 'thump', -7); X.sf(tCrk + 0.02, 'lowhit', -12);
  X.sf(c6 - 0.1, 'whoosh', -12); X.sf(tPins + 0.1, 'pop', -14); X.sf(c12 - 0.1, 'whoosh', -12); X.sf(tGag, 'lowhit', -9); X.sf(tB + 0.02, 'ding', -14);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c2, c3, 'room'], [c10, c11, 'ward']] });
}
