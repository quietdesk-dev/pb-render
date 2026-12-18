// kit/wide/v3l222.js (W1e 12-17): s222 "What If You Put Glue in Your Eye by Mistake". From spec-skeleton.js (U1) + the v3l206p / v3l215 / v3l216 patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s222-SHOTLIST.md. Real look (girlB: auburn ponytail, fair skin, freckles) in a hot-pink tee; the SAME skin in every view.
// The glued eye = real.js opt-in P.shutEye (one lid line + a clear glue bead; P.cream = the ointment): no redness, no swelling, no gore. Cartoon boards for the eye (kit/lib/boards222.js).
// Hands never go over her eyes (FACE ZONE): in frame 0 the FAR arm (drawn behind the head) holds the bottle above her head, its tip just over her eye; in the ER only a drawn gloved hand brings the tube in beside the eye.
// Library sets + the two library orbits (class_orb, living_orb); no new plates.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, carRider, carDriver, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf } from './people.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards222.js';
const ANG = ['bed_teen_a_dark', 'bath_m_night', 'bed_teen_s_dark', 'bed_teen_a', 'car_d_night', 'car_ps_night', 'er2_a', 'class_orb', 'bath_m', 'bed_teen_s', 'living_orb'];
const X = await S0('s222-glue-eye-drops', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.girlB, kind: 'tee', top: '#FF5FA2', pants: '#3A3F8A' };
CAST.mom = { ...REAL_CAST.girlD }; CAST.doc = { ...REAL_CAST.docB };
// the ointment tube the doctor holds up (real size ~4 in)
addProp('tube222', 4, 'h', { rot: 0, r: 3, use: [0, 2], band: 4, draw(g) { g.fillStyle = INK; g.beginPath(); g.roundRect(-3.4, -9, 6.8, 15, 1.6); g.fill(); g.fillStyle = '#F4F6FA'; g.beginPath(); g.roundRect(-2.7, -8.3, 5.4, 13.6, 1.2); g.fill();
  g.fillStyle = '#2EC8A8'; g.fillRect(-2.7, -4, 5.4, 5); g.fillStyle = INK; g.fillRect(-1.6, 6, 3.2, 3.2); g.fillStyle = '#FF7A3A'; g.fillRect(-1.1, 6.4, 2.2, 2.4); } });
// ---- acts (one act per shot; hands by IK, never over the eyes). se = which eye is glued (0 = the screen-left eye when she faces right) ----
const EYE = (P, o) => { if (o.se != null && (o.shutAt == null || o._t >= o.shutAt) && (o.openAt == null || o._t < o.openAt)) P.shutEye = o.se; return P; };
const tt = (fn) => (t, o = {}) => fn(t, { ...o, _t: t });
// frame 0: head back, eyes up, the FAR (back) hand holds the bottle above her head (the back arm is drawn behind the head)
ACTIONS.drops222 = tt((t, o) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); P.head -= 0.22; P.lookUp = 1; P.ex = 'calm'; P.mouth = 0.2;
  const Hd = headOf(P), ha = P.lean + P.head, lx = (cos(ha) * -8.7 + sin(ha) * 1.5) * 0.86 - 2.5 * sin(P.lean);   // the hand grips the bottle's base, straight above her eye
  reach(P, 'B', [Hd[0] + lx, Hd[1] - 36 + 1.5 * sin(t * 5)], 0); reach(P, 'F', [S[0] + 22, S[1] + 58], 0); return P; });
// panic: one eye glued shut, hands out in front at chest height, a small shake
ACTIONS.panic222 = tt((t, o) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss((t - (o.at ?? 0)) / 0.25), w = sin(t * 14);
  P.ex = k > 0.3 ? 'scared' : (o.ex0 || 'calm'); P.mouth = 0.55 * k; P.head += 0.03 * w * k; P.browUp = k;
  reach(P, 'F', [S[0] + 24 + 12 * k, S[1] + 52 - 18 * k + 4 * w * k], 0); reach(P, 'B', [S[0] + 4, S[1] + 56 - 14 * k - 4 * w * k], 0); return EYE(P, o); });
// in the dark, sleepy, she reaches out for the nightstand
ACTIONS.reach222 = tt((t, o) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss((t - (o.at ?? 0.5)) / 0.6), w = sin(t * 3);
  P.ex = 'tired'; P.lean += 0.12 * k; P.head += 0.08; reach(P, 'F', [S[0] + lerp(24, 66, k) + 3 * w * k, S[1] + lerp(56, 30, k)], 0); reach(P, 'B', [S[0] + 2, S[1] + 60], 0); return P; });
// she holds the tiny bottle up at chest height and squints at it
ACTIONS.squint222 = tt((t, o) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); P.ex = 'focus'; P.head += 0.12; P.mouth = 0.1;
  reach(P, 'F', [S[0] + 30, S[1] + 24 + 2 * sin(t * 4)], 0); reach(P, 'B', [S[0] + 8, S[1] + 58], 0); return P; });
// passenger / class / bed: the eye stays shut
ACTIONS.rider222 = tt((t, o) => { const P = ACTIONS.calmWatch(t, o); P.ex = o.ex || 'worried'; P.mouth = 0.15; return EYE(P, o); });
ACTIONS.class222 = tt((t, o) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); P.ex = 'sad'; P.head += 0.05 * sin(t * 1.3);
  reach(P, 'F', [S[0] + 30, S[1] + 52 + 3 * sin(t * 6)], 0); reach(P, 'B', [S[0] + 14, S[1] + 56], 0); return EYE(P, o); });
ACTIONS.bed222 = tt((t, o) => { const P = ACTIONS.bedHead(t, o); P.cream = o.creamAt != null ? ss((t - o.creamAt) / 0.35) : 0; return EYE(P, o); });
// at the mirror: the glued eye pops open on "lets go", she grins
ACTIONS.open222 = tt((t, o) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), k = ss((t - (o.openAt ?? 0.5)) / 0.3);
  P.ex = t < (o.openAt ?? 0.5) ? 'worried' : k < 0.6 ? 'shocked' : 'grin'; P.mouth = 0.3 * k; P.browUp = k;
  reach(P, 'F', [S[0] + 26, S[1] + 56 - 6 * k], 0); reach(P, 'B', [S[0] + 6, S[1] + 58], 0); return EYE(P, o); });
ACTIONS.fine222 = tt((t, o) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P); P.ex = 'happy'; P.mouth = 0.25; P.head += 0.04 * sin(t * 3);
  reach(P, 'F', [S[0] + 30, S[1] + 30 + 4 * sin(t * 5)], 0); reach(P, 'B', [S[0] + 6, S[1] + 58], 0); return P; });
// on the couch, gluing on a fake nail: both hands together in front of her chest
ACTIONS.nail222 = tt((t, o) => { const P = ACTIONS.calmWatch(t, o), S = shoulderOf(P), w = sin(t * 7); P.ex = 'focus'; P.head += 0.16; P.mouth = 0.05;
  reach(P, 'F', [S[0] + 32 + 3 * w, S[1] + 40 - 4 * abs(w)], 0); reach(P, 'B', [S[0] + 26, S[1] + 48], 0); return P; });
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const hand = (p, act, o, t0, j = 'CF') => (t) => X.jointAt(p, act, t - t0, o, j);
  // ---- word times (cloud take, exact) ----
  const t2 = w(1, 'and') - 0.05, tGlued = w(1, 'glued'), tHere = w(1, "here's") - 0.05, tL2 = w(2, 'in') - 0.05, tReach = w(2, 'reaches'), tBut = w(3, 'but') - 0.05, tGrab = w(3, 'grabs');
  const tTiny = w(3, 'a') - 0.05, tOne = w(4, 'one') - 0.05, tIn4 = w(4, 'in'), tAnd4 = w(4, 'and') - 0.05, tStick = w(4, 'stick'), tL5 = w(5, 'her') - 0.05, tTo5 = w(5, 'to') - 0.05;
  const tL6 = w(6, 'the') - 0.05, tCovers = w(6, 'covers'), tTo6 = w(6, 'to') - 0.05, tSoft = w(6, 'soften'), tL7 = w(7, 'for') - 0.05, tPir = w(7, 'pirate') - 0.05;
  const tL8 = w(8, 'then') - 0.05, tLets = w(8, 'lets'), tAnd8 = w(8, 'and') - 0.05, tL9 = w(9, 'back') - 0.05, tGlues = w(9, 'glues'), tGag = w(9, 'and') - 0.05, tPops = w(9, 'pops');
  const seat = (A) => X.proj(A, [-0.3, 0.54, -1.08]);
  const bed = (A, act, o, f = 1) => sit(A, { p: X.place(A, seat(A), 'hero', act, o, 0.25, f, { by: 'hip' }), act, o });
  const tiny = (p) => 0.52 * p.r / 116;
  // ---------- V1 frame 0: on the bed edge at night, head back, the bottle above her eye, a drop falling (bed_teen_a_dark) ----------
  const BA = 'bed_teen_a_dark', O1 = { seated: 1 }, q1 = bed(BA, 'drops222', O1), p1 = q1.p, z1 = X.headZ(p1, 420), chA = pt(BA, 'chestTop'), hB1 = hand(p1, 'drops222', O1, -1, 'CB'), hd1 = hand(p1, 'drops222', O1, -1, 'Hd');
  // her screen-left eye, from the rotated head (real.js: head drawn at Hd - 2.5 u up, rotated by lean + head, scaled hk; the eye at local (-8.7, -1.5))
  const eye1 = (t) => { const P = ACTIONS.drops222(t + 1, O1), ha = P.lean + P.head, H = hd1(t), hk = 0.86, ex = -8.7, ey = -1.5, lx = (cos(ha) * ex - sin(ha) * ey) * hk - 2.5 * sin(P.lean), ly = (sin(ha) * ex + cos(ha) * ey) * hk + 2.5 * cos(P.lean); return [H[0] + p1.f * p1.sc * lx, H[1] + p1.sc * ly]; };
  const dropper = (g, tl, v, t) => { const s = tiny(p1), eye = eye1(t), tip = [eye[0], eye[1] - 0.2 * p1.r], k = ((t + 0.3) % 0.6) / 0.6;
    B.bottle(g, tip[0], tip[1] - 118 * s, s, '#FF3E8A', ' ', PI); const y = lerp(tip[1] + 0.04 * p1.r, eye[1] - 0.05 * p1.r, k * k), x = tip[0], d = 0.085 * p1.r;
    g.fillStyle = INK; g.beginPath(); g.ellipse(x, y, d * 0.9, d * 1.2, 0, 0, 7); g.fill(); g.fillStyle = '#FFF3C8'; g.beginPath(); g.ellipse(x, y, d * 0.65, d * 0.95, 0, 0, 7); g.fill(); };
  X.shot(BA, 0, t2, { label: '1 she puts in eye drops (head back, the bottle over her eye, a drop falls)', so: { night: 1 }, cam: X.KC(0, [[0, p1.hx + 0.1 * p1.r, p1.hy + 0.75 * p1.r, z1 * 0.96], [t2, p1.hx + 0.05 * p1.r, p1.hy + 0.7 * p1.r, z1 * 1.04]]),
    people: [X.who('me', p1, [[-1, 'drops222', O1]], { clipBelow: chA[1] })], fore: [layer(BA, 'mid'), dropper] });
  X.key(0, t2, 'bottle', (t) => { const s = tiny(p1), e = eye1(t), cy = e[1] - 0.2 * p1.r - 118 * s; return [e[0] - 60 * s, cy - 120 * s, e[0] + 60 * s, cy + 118 * s]; });
  // ---------- V2 and her eye glued shut: at the bathroom mirror (night), one eye shut on 'glued', she panics (bath_m_night, waist-up behind the vanity) ----------
  const BM = 'bath_m_night', O2 = { se: 0, shutAt: tGlued - t2 + 0.05, at: tGlued - t2 + 0.05, ex0: 'worried' }, pM = standOn(X, BM, 'mir', 'hero', 'panic222', O2, 1), zM = X.headZ(pM, 440);
  X.whip(t2, { dx: 150 });
  X.shot(BM, t2, tL2, { label: '2 her eye glued shut (the mirror, she panics); here is what happened', cam: X.KC(t2, [[t2, pM.hx + 0.2 * pM.r, pM.hy + (960 - 760) / zM, zM * 0.88], [tGlued + 0.1, pM.hx + 0.2 * pM.r, pM.hy + (960 - 800) / zM, zM * 0.96], [tL2, pM.hx + 0.1 * pM.r, pM.hy + (960 - 860) / zM, zM * 1.12]]),
    people: [X.who('me', pM, [[t2, 'panic222', O2]])], fore: [layer(BM, 'vanity')] });
  // ---------- V4 in the dark, she reaches for her eye drops: on the bed edge, sleepy, her arm out to the nightstand (bed_teen_s_dark) ----------
  const BS = 'bed_teen_s_dark', O4 = { seated: 1, at: tReach - tL2 + 0.5 - 0.1 }, q4 = sit(BS, { p: X.place(BS, 'seat', 'hero', 'reach222', O4, 0.25, 1, { by: 'hip' }), act: 'reach222', o: O4 }), p4 = q4.p, z4 = X.headZ(p4, 360);
  X.whip(tL2, { dx: -150 });
  X.shot(BS, tL2, tBut, { label: '4 in the dark she reaches for her eye drops', so: { night: 1 }, cam: X.KC(tL2, [[tL2, p4.hx + 0.9 * p4.r, p4.hy + 1.6 * p4.r, z4 * 0.97], [tBut, p4.hx + 1.2 * p4.r, p4.hy + 1.6 * p4.r, z4 * 1.04]]),
    people: [X.who('me', p4, [[tL2 - 0.5, 'reach222', O4]])] });
  // ---------- V5 [board] but she grabs her nail glue: the nightstand, two lookalike bottles, her hand takes the NAIL GLUE ----------
  X.whip(tBut, { dx: 150 });
  X.board(B.nightBoard, tBut, tTiny, { label: '5 board: she grabs the nail glue (two lookalike bottles)', bg: '#1E1A5A', diagram: false, o: { grabAt: tGrab - tBut + 0.1 }, cam: X.KC(tBut, [[tBut, 540, 960, 1.0], [tTiny, 560, 1000, 1.07]], false) });
  // ---------- V6 a tiny bottle the same shape: back on the bed edge she squints at the tiny bottle in her hand (bed_teen_a_dark, closer) ----------
  const O6 = { seated: 1 }, q6 = bed(BA, 'squint222', O6), p6 = q6.p, z6 = X.headZ(p6, 440), hF6 = hand(p6, 'squint222', O6, tTiny - 0.5);
  const held = (g, tl, v, t) => { const h = hF6(t), s = 0.62 * p6.r / 116; B.bottle(g, h[0] + 0.05 * p6.r, h[1] - 0.55 * p6.r, s, '#FF3E8A', 'NAIL GLUE', -0.1); glow(g, h[0], h[1] - 0.6 * p6.r, 1.0 * p6.r, 'rgba(255,150,200,0.8)', 0.35); };
  X.whip(tTiny, { dx: -150 });
  X.shot(BA, tTiny, tOne, { label: '6 a tiny bottle, the same shape (she squints at it)', so: { night: 1 }, cam: X.KC(tTiny, [[tTiny, p6.hx + 0.4 * p6.r, p6.hy + 0.95 * p6.r, z6 * 0.97], [tOne, p6.hx + 0.4 * p6.r, p6.hy + 0.9 * p6.r, z6 * 1.04]]),
    people: [X.who('me', p6, [[tTiny - 0.5, 'squint222', O6]], { clipBelow: chA[1] })], fore: [layer(BA, 'mid'), held] });
  X.key(tTiny, tOne, 'bottle', (t) => { const h = hF6(t), s = 0.62 * p6.r / 116; return [h[0] + 0.05 * p6.r - 60 * s, h[1] - 0.55 * p6.r - 120 * s, h[0] + 0.05 * p6.r + 60 * s, h[1] - 0.55 * p6.r + 125 * s]; });
  // ---------- V7 [board] one drop goes in: her face close, the drop falls into her eye, the lids snap shut ----------
  X.whip(tOne, { zoom: 0.16 });
  X.board(B.eyeBoard222, tOne, tAnd4, { label: '7 board: one drop of glue goes into her eye', bg: '#2A2478', diagram: false, o: { mode: 'drop', landAt: tIn4 - tOne }, cam: X.KC(tOne, [[tOne, 540, 960, 1.0], [tAnd4, 520, 1000, 1.08]], false) });
  // ---------- V8 and her eyelids stick together: the light on, she panics, one eye glued shut (bed_teen_a, lit) ----------
  const BL = 'bed_teen_a', O8 = { seated: 1, se: 0, at: 0.1 }, q8 = bed(BL, 'panic222', O8), p8 = q8.p, z8 = X.headZ(p8, 440), chL = pt(BL, 'chestTop');
  X.shot(BL, tAnd4, tL5, { label: '8 her eyelids stick together (light on, panic)', cam: X.KC(tAnd4, [[tAnd4, p8.hx + 0.2 * p8.r, p8.hy + 0.9 * p8.r, z8 * 0.98], [tL5, p8.hx + 0.2 * p8.r, p8.hy + 0.85 * p8.r, z8 * 1.06]]),
    people: [X.who('me', p8, [[tAnd4, 'panic222', O8]], { clipBelow: chL[1] })], fore: [layer(BL, 'mid')] });
  // ---------- V9 her mom rushes her: mom at the wheel at night, driving fast (car_d_night) ----------
  const CD = 'car_d_night', qM = sit(CD, carDriver(X, CD, 'mom', 1, { steer: 0.25, ex: 'scared', shake: 1, jolt: [0.3] })), pMo = qM.p, zMo = X.headZ(pMo, 420);
  X.whip(tL5, { dx: -150 });
  X.shot(CD, tL5, tTo5, { label: '9 her mom rushes her (driving fast at night)', cam: X.KC(tL5, [[tL5, pMo.hx, pMo.hy + 1.1 * pMo.r, zMo * 0.97], [tTo5, pMo.hx, pMo.hy + 1.05 * pMo.r, zMo * 1.04]]),
    people: [X.who('mom', pMo, [[tL5 - 0.5, qM.act, qM.o]])], fore: [layer(CD, 'dash')] });
  // ---------- V10 to the ER: her in the passenger seat, one eye shut, worried (car_ps_night, profile from the driver seat) ----------
  const CP = 'car_ps_night', O10 = { se: 1, ex: 'worried' }, qC = sit(CP, carRider(X, CP, 'hero', -1, 'rider222', O10)), pC = qC.p, zC = X.headZ(pC, 420);
  X.whip(tTo5, { dx: 150 });
  X.shot(CP, tTo5, tL6, { label: '10 to the ER (her in the passenger seat, one eye shut)', cam: X.KC(tTo5, [[tTo5, pC.hx - 0.2 * pC.r, pC.hy + 1.0 * pC.r, zC * 0.97], [tL6, pC.hx - 0.2 * pC.r, pC.hy + 0.95 * pC.r, zC * 1.04]]),
    people: [X.who('me', pC, [[tTo5 - 0.5, qC.act, qC.o]])], fore: [layer(CP, 'console')] });
  // ---------- V11 the doctor covers her eye in oily cream: her on the ER pillow; the doctor's gloved hand brings the tube in from the left (the nozzle stops beside the eye), the cream covers the shut eye on 'covers' (er2_a) ----------
  const EW = 'er2_a', O11 = { se: 0, exAt: [[0, 'worried']], creamAt: tCovers - tL6 + 1 }, pE = X.place(EW, 'head', 'hero', 'bed222', O11, 0.25, 1), zE = X.headZ(pE, 420);
  const glove = (g, tl, v, t) => { const k = ss((t - tL6 - 0.1) / 0.45) * (1 - ss((t - tTo6 + 0.35) / 0.3)), r = pE.r, nx = pE.hx - 0.78 * r - (1 - k) * 2.6 * r, ny = pE.hy - 0.02 * r, sq = 0.05 * r * max(0, sin((t - tCovers) * 9)) * (t > tCovers - 0.1 && t < tCovers + 0.6 ? 1 : 0);
    g.save(); g.translate(nx, ny); g.rotate(-0.08); g.lineCap = 'round';
    g.fillStyle = INK; g.beginPath(); g.roundRect(-3.2 * r, -0.36 * r, 1.6 * r, 0.72 * r, 0.3 * r); g.fill(); g.fillStyle = '#F4F4F6'; g.beginPath(); g.roundRect(-3.15 * r, -0.3 * r, 1.5 * r, 0.6 * r, 0.26 * r); g.fill();
    g.fillStyle = INK; g.beginPath(); g.ellipse(-1.35 * r, 0, 0.42 * r + sq, 0.34 * r, 0, 0, 7); g.fill(); g.fillStyle = '#6AB8F0'; g.beginPath(); g.ellipse(-1.35 * r, 0, 0.36 * r + sq, 0.28 * r, 0, 0, 7); g.fill();
    g.fillStyle = INK; g.beginPath(); g.roundRect(-1.15 * r, -0.16 * r, 0.95 * r, 0.32 * r, 0.08 * r); g.fill(); g.fillStyle = '#F4F6FA'; g.beginPath(); g.roundRect(-1.11 * r, -0.12 * r, 0.87 * r, 0.24 * r, 0.06 * r); g.fill();
    g.fillStyle = '#2EC8A8'; g.fillRect(-0.85 * r, -0.12 * r, 0.3 * r, 0.24 * r); g.fillStyle = INK; g.beginPath(); g.moveTo(-0.24 * r, -0.1 * r); g.lineTo(0, -0.03 * r); g.lineTo(0, 0.03 * r); g.lineTo(-0.24 * r, 0.1 * r); g.fill();
    g.restore(); };
  X.whip(tL6, { dx: -150 });
  X.shot(EW, tL6, tTo6, { label: '11 the doctor covers her eye in oily cream (gloved hand, the tube)', cam: X.KC(tL6, [[tL6, pE.hx - 0.6 * pE.r, pE.hy + 0.8 * pE.r, zE * 0.97], [tTo6, pE.hx - 0.6 * pE.r, pE.hy + 0.7 * pE.r, zE * 1.05]]),
    people: [{ ...X.who('me', pE, [[tL6 - 1, 'bed222', O11]], { clipBelow: pE.hy + pE.r * 0.95 }), front: true }], fore: [layer(EW, 'blanket'), layer(EW, 'rails'), glove] });
  X.key(tL6 + 0.6, tTo6 - 0.4, 'tube', () => [pE.hx - 2.0 * pE.r, pE.hy - 0.4 * pE.r, pE.hx - 0.7 * pE.r, pE.hy + 0.4 * pE.r]);
  // ---------- V12 [board] to soften the glue: the cream over the lid, the glue bead melts away ----------
  X.whip(tTo6, { zoom: 0.16 });
  X.board(B.eyeBoard222, tTo6, tL7, { label: '12 board: the cream softens the glue', bg: '#3FB8C8', diagram: false, o: { mode: 'soften', softAt: tSoft - tTo6 }, cam: X.KC(tTo6, [[tTo6, 540, 980, 1.02], [tL7, 540, 1010, 1.09]], false) });
  // ---------- V13 ORBIT for two days she has one eye shut: at her school desk, the camera travels ~54 deg around her (class_orb) ----------
  const LO = 'class_orb', OR = X.orbit(LO, tL7, tPir, { yaw0: 0 }), O13 = { seated: 1, se: 0 }, qo = sit(LO, { p: X.place(LO, 'orbHead', 'hero', 'class222', O13, 0.25, 1), act: 'class222', o: O13 }), po = qo.p, zO = X.headZ(po, 400);
  X.whip(tL7, { dx: 150 });
  X.shot(LO, tL7, tPir, { label: '13 orbit: two days with one eye shut, at her desk', so: OR.so, cam: X.KC(tL7, [[tL7, po.hx, po.hy + 1.5 * po.r, zO * 0.97], [tPir, po.hx, po.hy + 1.6 * po.r, zO * 1.02]]),
    people: [{ ...X.who('me', po, [[tL7, 'class222', O13]], { clipBelow: po.hy + 3.0 * po.r }), yawAt: OR.yawAt }] });
  // ---------- V14 [board] like a pirate: her on a pirate ship, the eye patch, the hat, a parrot ----------
  X.whip(tPir, { zoom: 0.16 });
  X.board(B.pirateBoard, tPir, tL8, { label: '14 board: like a pirate', bg: '#FF9A3A', diagram: false, cam: X.KC(tPir, [[tPir, 540, 960, 1.0], [tL8, 540, 990, 1.06]], false) });
  // ---------- V15 then the glue lets go: at the mirror (day), the shut eye pops open on 'lets', she grins (bath_m) ----------
  const BD = 'bath_m', O15 = { se: 0, openAt: tLets - tL8 + 0.05 }, pB = standOn(X, BD, 'mir', 'hero', 'open222', O15, 1), zB = X.headZ(pB, 450);
  X.whip(tL8, { dx: -150 });
  X.shot(BD, tL8, tAnd8, { label: '15 then the glue lets go (the eye pops open at the mirror)', cam: X.KC(tL8, [[tL8, pB.hx + 0.2 * pB.r, pB.hy + (960 - 820) / zB, zB * 0.98], [tAnd8, pB.hx + 0.2 * pB.r, pB.hy + (960 - 840) / zB, zB * 1.05]]),
    people: [X.who('me', pB, [[tL8, 'open222', O15]])], fore: [layer(BD, 'vanity')] });
  // ---------- V16 and her eye is fine: on her bed in the morning sun, both eyes open, she smiles (bed_teen_s) ----------
  const BT = 'bed_teen_s', O16 = { seated: 1 }, q16 = sit(BT, { p: X.place(BT, 'seat', 'hero', 'fine222', O16, 0.25, -1, { by: 'hip' }), act: 'fine222', o: O16 }), p16 = q16.p, z16 = X.headZ(p16, 400);
  X.whip(tAnd8, { dx: 150 });
  X.shot(BT, tAnd8, tL9, { label: '16 and her eye is fine (both eyes open, she smiles)', cam: X.KC(tAnd8, [[tAnd8, p16.hx, p16.hy + 1.4 * p16.r, z16 * 0.97], [tL9, p16.hx, p16.hy + 1.35 * p16.r, z16 * 1.04]]),
    people: [X.who('me', p16, [[tAnd8 - 0.5, 'fine222', O16]])] });
  // ---------- V17 ORBIT back home, she glues on a fake nail: on the couch, the camera travels around her (living_orb) ----------
  const LV = 'living_orb', OR2 = X.orbit(LV, tL9, tGag, { yaw0: 0.15 }), O17 = { seated: 1 }, q17 = sit(LV, { p: X.place(LV, 'couchHip2', 'hero', 'nail222', O17, 0.25, 1, { by: 'hip' }), act: 'nail222', o: O17 }), p17 = q17.p, z17 = X.headZ(p17, 400);
  const hF17 = hand(p17, 'nail222', O17, tL9), hB17 = hand(p17, 'nail222', O17, tL9, 'CB');
  const nailUp = (g, tl, v, t) => { const a = hF17(t), b = hB17(t), s = 0.2 * p17.r, k = ss((t - tGlues) / 0.3); g.save(); g.translate(lerp(a[0], b[0], 0.5 * k) + 0.05 * p17.r, lerp(a[1], b[1], 0.5 * k) - 0.18 * p17.r);
    g.fillStyle = INK; g.beginPath(); g.roundRect(-s * 0.6, -s * 0.8, s * 1.2, s * 1.6, s * 0.5); g.fill(); g.fillStyle = '#FF3E8A'; g.beginPath(); g.roundRect(-s * 0.45, -s * 0.65, s * 0.9, s * 1.3, s * 0.4); g.fill(); g.restore(); };
  X.whip(tL9, { dx: -150 });
  X.shot(LV, tL9, tGag, { label: '17 orbit: back home she glues on a fake nail (couch)', so: OR2.so, cam: X.KC(tL9, [[tL9, p17.hx + 0.3 * p17.r, p17.hy + 1.6 * p17.r, z17 * 0.96], [tGag, p17.hx + 0.4 * p17.r, p17.hy + 1.7 * p17.r, z17 * 1.02]]),
    people: [{ ...X.who('me', p17, [[tL9, 'nail222', O17]], { clipBelow: p17.hy + 3.2 * p17.r }), yawAt: OR2.yawAt }], fore: [nailUp] });
  // ---------- V18 THE GAG (hard cut, music stops, low hit): before lunch the fake nail pops off (the clock at 11:40, the LUNCH box) ----------
  X.board(B.nailGagBoard, tGag, END, { label: '18 gag: the nail pops off before lunch', diagram: false, o: { popAt: tPops - tGag }, cam: X.KC(tGag, [[tGag, 540, 1000, 1.0], [END, 540, 1030, 1.07]], false) });
  // ---------- plates ----------
  for (const a of ANG) regPlate(a, (g, tl, v, so, t) => { (SE[a] || []).forEach((f) => f()); if (so && so.night && (a === BA || a === BS)) { const l = pt(a, 'window'); glow(g, l[0], l[1], 420, 'rgba(170,190,255,0.7)', 0.45); } });
  // ---------- captions + sound (X.done keeps the whoosh budget; nothing on "Here's") ----------
  X.caps({ em: ['drops,', 'glued', 'dark,', 'nail', 'glue,', 'tiny', 'drop', 'stick', 'mom', 'er.', 'cream', 'soften', 'two', 'pirate.', 'lets', 'fine.', 'fake', 'pops', 'lunch.'], yAt: () => 1400 });
  X.sf(tGlued + 0.05, 'thump', -14); X.sf(t2 - 0.1, 'whoosh', -12); X.sf(tBut - 0.1, 'whoosh', -12); X.sf(tGrab + 0.15, 'pop', -16);
  X.sf(tOne - 0.1, 'whoosh', -11); X.sf(tIn4, 'pop', -14); X.sf(tStick, 'thump', -12); X.sf(tStick + 0.3, 'heartbeat', -15);
  X.sf(tL6 - 0.1, 'whoosh', -12); X.sf(tCovers + 0.05, 'pop', -18); X.sf(tPir + 0.05, 'ding', -15); X.sf(tL8 - 0.1, 'whoosh', -12); X.sf(tLets + 0.05, 'pop', -12); X.sf(tAnd8 + 0.2, 'ding', -16);
  X.sf(tGag, 'lowhit', -8); X.sf(tPops + 0.05, 'boing', -12);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, tHere, 'room'], [tL6, tL7, 'ward']] });
}
