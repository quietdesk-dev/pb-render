// kit/wide/v3l221.js (W2k 12-18): s221 "What If You Sneezed While Driving" (re-hooked take: "This guy sneezed so hard, he almost killed himself."). From kit/lib/spec-skeleton.js (U1).
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s221-SHOTLIST.md. Real look: hero guyB (red jacket), farmer oldA (grandma), paramedic nurseA in a navy uniform (female cast).
// Places: car (car_d / car_d_night / car_v / car_s), street (street_a / _b / _c), the farm stand (yard_c + pumpkins), 5 boards (kit/lib/boards221.js). Every cut hangs on a word (X.w).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, carDriver, carSeat, carPovHands, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, headOf } from './people.js';
import * as BX from '../lib/boards221.js';
const ANG = ['car_d', 'street_a', 'yard_b', 'car_d_night', 'car_v', 'car_s', 'yard_c', 'street_b'];
const X = await S0('s221-sneeze-driving', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyB };                                                      // red jacket over the cobalt car; never change skin for a gag
CAST.farm221 = { ...REAL_CAST.oldA, top: '#5A9A3A' };
CAST.medic221 = { ...REAL_CAST.nurseA, top: '#2A3E78', pants: '#22305E' };              // navy paramedic uniform (female cast)
const R = 31;
// ---------- acts ----------
// at the wheel: hands stay on the grips (drive), the sneeze snap = a drive jolt at o.at; ah-ah (head back, eyes squint) before it, eyes SHUT through o.shut
ACTIONS.sneezeDrive221 = (t, o = {}) => { const at = o.at ?? 99, P = ACTIONS.drive(t, { ...o, jolt: [...(o.jolt || []), ...(at < 90 ? [at - 0.05] : [])] }), ah = ss((t - at + 0.7) / 0.5) * (1 - ss((t - at) / 0.06)), hit = max(0, sin(cl((t - at) / 0.45) * PI));
  P.head += -0.1 * ah + 0.1 * hit; P.mouth = max(P.mouth || 0, 0.45 * ah + 0.85 * hit);
  P.ex = t < at - 0.7 ? (o.ex || 'calm') : t < at ? 'pain' : t < (o.shut ?? at + 0.8) ? 'asleep' : (o.after || 'shocked'); return P; };
// driving with the eyes shut (asleep face), drifting
ACTIONS.blind221 = (t, o = {}) => { const P = ACTIONS.drive(t, o); P.ex = 'asleep'; P.mouth = 0.1 + 0.05 * sin(t * 3); P.head += 0.03 * sin(t * 2.4); return P; };
// walking to his car, happy, swinging his keys (front hand)
ACTIONS.walk221 = (t, o = {}) => { const P = ACTIONS.walk(t, { rate: o.rate || 0.6 }); P.ex = 'happy'; P.mouth = 0.2; P.head += 0.04 * sin(t * 6); P.hF = 'grip'; return P; };
// at the curb, happy, the front hand bounces his car keys at chest height
ACTIONS.keys221 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'happy' }), S = shoulderOf(P), b = sin(t * 9); reach(P, 'F', [S[0] + 30, S[1] + 46 + 6 * b], 0.2); P.hF = 'grip'; reach(P, 'B', [S[0] + 12, S[1] + 58], 0.2);
  P.ex = 'happy'; P.mouth = 0.25; P.head += 0.05 * sin(t * 4.5); P.lean += 0.04 * sin(t * 2.6); return P; };
// dazed behind the hood (flash-forward), hands on the hood; o.relief = he breathes out + smiles at o.relief, dusts his chest with the front hand
ACTIONS.daze221 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'dizzy' }), S = shoulderOf(P), rl = o.relief != null ? ss((t - o.relief) / 0.4) : 0, du = o.dust != null ? ss((t - o.dust) / 0.3) * (1 - ss((t - o.dust - 0.9) / 0.3)) : 0;
  P.head += 0.06 * sin(t * 2.6) * (1 - 0.6 * rl); P.lean += 0.05 * sin(t * 1.9);
  reach(P, 'F', [S[0] + lerp(26, 10, du) + 6 * du * sin(t * 14), S[1] + lerp(64, 34, du)], 0.2); reach(P, 'B', [S[0] + 26, S[1] + 64], 0.2); P.hF = du > 0.3 ? 'open' : 'palm'; P.hB = 'palm';
  P.ex = rl > 0.5 ? 'happy' : 'dizzy'; P.mouth = 0.25 + 0.1 * sin(t * 3); return P; };
// squinting into the penlight, nose twitching (no hands near the face)
ACTIONS.squint221 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'pain' }), S = shoulderOf(P); reach(P, 'F', [S[0] + 14, S[1] + 58], 0.2); reach(P, 'B', [S[0] + 12, S[1] + 58], 0.2);
  P.ex = 'pain'; P.head += -0.05 * ss(t / 0.8) + 0.03 * sin(t * 9); P.mouth = 0.15 + 0.1 * abs(sin(t * 5)); P.lean += 0.03 * sin(t * 2); return P; };
// standing ACHOO toward the person in front: ah (head back) then the snap forward at o.at; hands stay low at his sides
ACTIONS.sneezeStand221 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'pain' }), at = o.at ?? 0.4, ah = ss((t - at + 0.45) / 0.35) * (1 - ss((t - at) / 0.06)), hit = max(0, sin(cl((t - at) / 0.5) * PI)), S = shoulderOf(P);
  P.lean += -0.05 * ah + 0.14 * hit; P.head += -0.12 * ah + 0.12 * hit; reach(P, 'F', [S[0] + 16, S[1] + 60], 0.2); reach(P, 'B', [S[0] + 10, S[1] + 60], 0.2); P.hF = P.hB = 'open';
  P.ex = t < at ? 'pain' : t < at + 0.6 ? 'asleep' : 'shocked'; P.mouth = 0.4 * ah + 0.85 * hit; return P; };
// the paramedic: the front hand holds the penlight up toward his eyes (o.eye = his eye in her rig coords); o.hitAt = his sneeze hits her: she recoils, eyes shut, hand drops
ACTIONS.medic221 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'focus' }), S = shoulderOf(P), E = o.eye || [S[0] + 70, S[1] - 40], up = ss((t - (o.at ?? 0.1)) / 0.35), hk = o.hitAt != null ? ss((t - o.hitAt) / 0.15) : 0;
  const M = [lerp(S[0], E[0], 0.5), lerp(S[1], E[1], 0.5) + 0.2 * R], T = [lerp(S[0] + 22, M[0], up * (1 - hk)), lerp(S[1] + 60, M[1], up * (1 - hk))]; reach(P, 'F', T, 0.2); P.hF = 'grip'; reach(P, 'B', [S[0] + 12, S[1] + 58], 0.2);
  P.lean += -0.06 * hk + 0.02 * sin(t * 2.2); P.head += -0.08 * hk + 0.03 * sin(t * 3); P.ex = hk > 0.3 ? 'asleep' : 'focus'; P.mouth = hk > 0.3 ? 0.35 : 0.05; return P; };
// the farmer at her stand: looks up at the glare, then ducks (hands up at her sides, never over the face)
ACTIONS.farm221 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'curious' }), S = shoulderOf(P), see = ss((t - (o.see ?? 0.4)) / 0.25), dk = ss((t - (o.duck ?? 1.4)) / 0.35);
  reach(P, 'F', [S[0] + lerp(22, 34, see), S[1] + lerp(60, 20, see)], 0.2); reach(P, 'B', [S[0] + lerp(14, 28, see), S[1] + lerp(60, 24, see)], 0.2); P.hF = P.hB = see > 0.5 ? 'open' : 'palm';
  P.lean += 0.25 * dk + 0.03 * sin(t * 4); P.head += 0.05 * sin(t * 3) - 0.08 * see + 0.15 * dk; P.ex = see > 0.4 ? 'scared' : 'curious'; P.mouth = 0.7 * see; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seat = (ang, q) => (SE[ang] = SE[ang] || []).push(carSeat(X, q));
  const J = (p, act, o, t0, nm = 'Hd') => (t) => X.jointAt(p, act, t - t0, o, nm);
  const JX = (p, act, o, t0, nm = 'Hd') => (t) => { const Q = X.jointAt(p, act, t - t0, o, nm), d = (ACTIONS[act](t - t0, o).dx || 0) * p.f * p.sc; return [Q[0] + d, Q[1]]; };
  // mist from the mouth: dir = 0 (toward the camera) or the facing; tA = the snap (abs)
  const mist = (p, act, o, t0, tA, dir, seed = 0) => (g, tl, v, t) => { const k = ss((t - tA) / 0.7); if (k <= 0 || k >= 1) return; const H = X.jointAt(p, act, t - t0, o, 'Hd'), r = p.rh || p.r;
    BX.mistPuff(g, H[0] + (dir ? dir * 0.75 * r : 0), H[1] + (dir ? 0.45 * r : 0.75 * r), dir, k, r, seed); };
  const lights = (g, t, W, H0) => { const on = sin(t * 11) > 0; glow(g, W * 0.12, H0, 520, on ? 'rgba(255,40,40,0.95)' : 'rgba(40,90,255,0.95)', 0.45); glow(g, W * 0.88, H0, 520, on ? 'rgba(40,90,255,0.95)' : 'rgba(255,40,40,0.95)', 0.45); };
  // ---- word times (cloud take, exact) ----
  const tAlmost = w(1, 'almost') - 0.05, tHere = w(1, "Here's") - 0.05, tL2 = w(2, 'He') - 0.05, tStraight = w(2, 'straight') - 0.05, tL3 = w(3, 'The') - 0.05, tAnd3 = w(3, 'and') - 0.05, tSnz3 = w(3, 'sneezes');
  const tL4 = w(4, 'His') - 0.05, tSlam = w(4, 'slam'), tL5 = w(5, 'At') - 0.05, tThats = w(5, "that's") - 0.02, tL6 = w(6, 'The') - 0.05, tAnd6 = w(6, 'and') - 0.05, tClips = w(6, 'clips');
  const tL7 = w(7, 'He') - 0.12, tFull = w(7, 'full') - 0.05, tStand = w(7, 'stand'), tL8 = w(8, 'The') - 0.05, tAirbag = w(8, 'airbag'), tBut = w(8, 'but') - 0.05, tOkay = w(8, 'okay');
  const tL9 = w(9, 'A') - 0.05, tShines = w(9, 'shines'), tGag = w(9, 'and') - 0.05, tSnz9 = w(9, 'sneezes');
  // ---------- V1 FRAME 0: mid-ACHOO at the wheel, eyes shut, mist, the car swerves (car_d) ----------
  const CD = 'car_d', T1 = -0.45, O1 = { at: 0.4, shut: 1.25, after: 'shocked', steer: [[0.45, 0], [0.8, 0.45], [1.3, -0.35], [1.8, 0.2], [2.2, 0]] }, q1 = carDriver(X, CD, 'hero', -1, O1), p1 = q1.p, z1 = X.headZ(p1, 410); seat(CD, q1);
  X.shot(CD, 0, tAlmost, { label: '1 frame 0: mid-sneeze at the wheel, the car swerves', so: { fast: 1 }, cam: X.KC(0, [[0, p1.hx, p1.hy + 0.15 * p1.r, z1 * 0.93], [tAlmost, p1.hx, p1.hy + 0.1 * p1.r, z1 * 1.06]]),
    people: [X.who('me', p1, [[T1, 'sneezeDrive221', q1.o]])], fore: [layer(CD, 'dash')] });
  X.tops(0, tAlmost, [mist(p1, 'sneezeDrive221', q1.o, T1, -0.35, 0, 1)]);
  X.shake(0.02, 16, 0.4);
  // ---------- V2 almost killed himself: flash-forward, dazed behind the smoking hood, pumpkin mess, red-blue lights (street_a) ----------
  const SA = 'street_a', p2 = standOn(X, SA, 'hood', 'hero', 'daze221', {}, -1), z2 = X.headZ(p2, 440), hood = pt(SA, 'carHood');
  const smoke = (x, y, s) => (g, tl, v, t) => { for (let i = 0; i < 6; i++) { const q = ((t * 0.5 + i / 6) % 1); glow(g, x + 60 * sin(i * 2 + t), y - 500 * q * s, (120 + 200 * q) * s, 'rgba(200,200,210,0.9)', 0.35 * (1 - q)); } };
  const mess = (g, tl, v, t) => { const s = p2.r / 31; for (let i = 0; i < 3; i++) BX.pumpkin(g, p2.hx + (1.7 + 0.75 * i) * p2.r * (i % 2 ? 1 : -1) * (i ? 1 : -1), hood[1] - 4 * s, (15 + 3 * (i % 2)) * s, i, 0.4 * (i - 1)); };
  X.whip(tAlmost, { dx: 150 });
  X.shot(SA, tAlmost, tHere, { label: '2 almost killed himself (flash-forward: the wreck)', so: { lights: 1 }, cam: X.KC(tAlmost, [[tAlmost, p2.hx, p2.hy + (960 - 800) / z2, z2 * 0.95], [tHere, p2.hx, p2.hy + (960 - 800) / z2, z2 * 1.04]]),
    people: [X.who('me', p2, [[tAlmost - 1, 'daze221', {}]])], fore: [layer(SA, 'car'), mess, smoke(p2.hx + 1.6 * (p2.rh || p2.r), hood[1], p2.r / 31), (g, tl, v, t) => { const on = sin(t * 11) > 0, rh = p2.rh || p2.r; glow(g, p2.hx - 2.2 * rh, p2.hy - 1.2 * rh, 2.2 * rh, on ? 'rgba(255,40,40,0.95)' : 'rgba(40,90,255,0.95)', 0.5); glow(g, p2.hx + 2.2 * rh, p2.hy - 1.2 * rh, 2.2 * rh, on ? 'rgba(40,90,255,0.95)' : 'rgba(255,40,40,0.95)', 0.5); }] });
  // ---------- V3 Here's what happened: earlier, at the curb by his car, he twirls his keys, happy (street_b) ----------
  const SB = 'street_b', p3 = standOn(X, SB, 'curb', 'hero', 'keys221', {}, 1), z3 = X.headZ(p3, 440), T3 = tHere - 0.3;
  const keys = (g, tl, v, t) => { const c = X.jointAt(p3, 'keys221', t - T3, {}, 'CF'), r = p3.rh || p3.r, a = sin(t * 9) * 0.6; g.save(); g.translate(c[0], c[1] + 0.1 * r); g.rotate(a); g.strokeStyle = '#D8D8E0'; g.lineWidth = 0.08 * r; g.beginPath(); g.arc(0, 0.25 * r, 0.18 * r, 0, 7); g.stroke();
    g.fillStyle = '#E8C84A'; g.strokeStyle = INK; g.lineWidth = 0.04 * r; g.beginPath(); g.roundRect(-0.06 * r, 0.4 * r, 0.12 * r, 0.42 * r, 0.04 * r); g.fill(); g.stroke(); g.fillStyle = '#2E5BFF'; g.beginPath(); g.roundRect(0.05 * r, 0.35 * r, 0.22 * r, 0.3 * r, 0.06 * r); g.fill(); g.stroke(); g.restore(); };
  X.whip(tHere, { dx: -150 });
  X.shot(SB, tHere, tL2, { label: "3 Here's what happened: earlier, at the curb, twirling his car keys", cam: X.KC(tHere, [[tHere, p3.hx - 0.3 * p3.r, p3.hy + (960 - 1000) / z3, z3 * 0.96], [tL2, p3.hx - 0.3 * p3.r, p3.hy + (960 - 1000) / z3, z3 * 1.03]]),
    people: [X.who('me', p3, [[T3, 'keys221', {}]])], fore: [keys] });
  X.key(tHere, tL2, 'keys', (t) => { const c = X.jointAt(p3, 'keys221', t - T3, {}, 'CF'), r = p3.rh || p3.r; return [c[0] - 0.3 * r, c[1], c[0] + 0.3 * r, c[1] + 0.9 * r]; });
  // ---------- V4 the dark tunnel: orange lamps sweep over him, then the white glare builds on 'straight' (car_d_night) ----------
  const CN = 'car_d_night', O4 = { steer: 0.06, ex: 'happy' }, q4 = carDriver(X, CN, 'hero', -1, O4), p4 = q4.p, z4 = X.headZ(p4, 410); seat(CN, q4);
  const tunnel = (g, tl, v, t) => { for (let i = 0; i < 3; i++) { const q = ((t * 1.7 + i / 3) % 1); glow(g, p4.hx + lerp(-500, 500, q) * 0.3, p4.hy - lerp(900, -200, q), 420, 'rgba(255,150,40,0.95)', 0.55 * sin(q * PI)); }
    const wk = ss((t - tStraight + 0.25) / 0.3); if (wk > 0) glow(g, p4.hx, p4.hy, 1400, 'rgba(255,255,240,1)', 0.9 * wk); };
  X.whip(tL2, { dx: 150 });
  X.shot(CN, tL2, tStraight, { label: '4 out of a dark tunnel (lamps sweep over him)', cam: X.KC(tL2, [[tL2, p4.hx, p4.hy + 0.15 * p4.r, z4 * 0.96], [tStraight, p4.hx, p4.hy + 0.1 * p4.r, z4 * 1.05]]),
    people: [X.who('me', p4, [[tL2 - 1, 'drive', q4.o]])], fore: [layer(CN, 'dash'), tunnel] });
  // ---------- V5 straight into bright sun: his POV, the white sun bloom flares over the road (car_v) ----------
  const CV = 'car_v', near = pt(CV, 'roadNear'), far = pt(CV, 'roadFar');
  const lids = (k, cx, cy, hh) => (g, tl, v, t) => { const kk = k * (0.85 + 0.15 * sin(t * 2.3)); for (const d of [-1, 1]) { const e = cy + d * hh * (1 - 0.32 * kk); g.fillStyle = 'rgba(70,40,30,0.93)'; g.beginPath(); g.moveTo(cx - 1600, cy + d * hh * 2.5); g.lineTo(cx + 1600, cy + d * hh * 2.5);
    g.lineTo(cx + 1600, e + d * 0.12 * hh); g.quadraticCurveTo(cx, e - d * 0.12 * hh, cx - 1600, e + d * 0.12 * hh); g.closePath(); g.fill(); } };
  X.whip(tStraight, { zoom: 0.14 });
  X.shot(CV, tStraight, tL3, { label: '5 straight into bright sun (POV, the sun bloom)', so: { pov: true, sun: 1 }, cam: X.KC(tStraight, [[tStraight, 790, 1500, 0.8], [tL3, 820, 1440, 0.92]]),
    fore: [layer(CV, 'dash'), carPovHands(CV, { t0: tStraight, sleeve: CAST.hero.top, skin: CAST.hero.skin, grip: [[0, 1]] })] });
  // ---------- V6 [board] the sudden light tickles his nose ----------
  X.whip(tL3, { zoom: 0.16 });
  X.board(BX.tickleBoard, tL3, tAnd3, { label: '6 board: the light tickles his nose', bg: '#FF9F45', cam: X.KC(tL3, [[tL3, 540, 960, 1.0], [tAnd3, 540, 940, 1.06]], false) });
  // ---------- V7 and he sneezes hard: profile, ACHOO, mist sprays the windshield (car_s) ----------
  const CS = 'car_s', T7 = tAnd3 - 0.3, O7 = { at: tSnz3 - T7 + 0.1, shut: 9, steer: 0.05 }, q7 = carDriver(X, CS, 'hero', 1, O7), p7 = q7.p, z7 = X.headZ(p7, 400); seat(CS, q7);
  X.whip(tAnd3, { dx: -150 });
  X.shot(CS, tAnd3, tL4, { label: '7 and he sneezes hard (profile ACHOO)', cam: X.KC(tAnd3, [[tAnd3, p7.hx + 0.9 * p7.r, p7.hy + 1.5 * p7.r, z7 * 0.96], [tL4, p7.hx + 0.9 * p7.r, p7.hy + 1.45 * p7.r, z7 * 1.05]]),
    people: [X.who('me', p7, [[T7, 'sneezeDrive221', q7.o]])], fore: [layer(CS, 'console')] });
  X.tops(tAnd3, tL4, [mist(p7, 'sneezeDrive221', q7.o, T7, tSnz3 + 0.1, 1, 2)]);
  X.shake(tSnz3 + 0.12, 14, 0.35);
  // ---------- V8 [board] his eyes slam shut for a second (POV lids + 1 SEC) ----------
  X.whip(tL4, { zoom: 0.16 });
  X.board(BX.lidsBoard, tL4, tL5, { label: '8 board: his eyes slam shut for a second', bg: '#4FB8FF', diagram: false, o: { shutAt: tSlam - tL4 + 0.1 }, cam: X.KC(tL4, [[tL4, 540, 960, 1.0], [tL5, 540, 960, 1.05]], false) });
  // ---------- V9 at sixty miles an hour: eyes shut, hands loose, speed streaks (car_d) ----------
  const O9 = { steer: [[0, 0], [1.4, 0.18]] }, q9 = carDriver(X, CD, 'hero', -1, O9), p9 = q9.p;
  X.whip(tL5, { dx: 150 });
  X.shot(CD, tL5, tThats, { label: '9 at sixty mph, eyes shut (speed streaks)', so: { fast: 1 }, cam: X.KC(tL5, [[tL5, p9.hx - 0.2 * p9.r, p9.hy + 0.2 * p9.r, z1 * 1.0], [tThats, p9.hx - 0.2 * p9.r, p9.hy + 0.15 * p9.r, z1 * 1.07]]),
    people: [X.who('me', p9, [[tL5, 'blind221', q9.o]])], fore: [layer(CD, 'dash')] });
  // ---------- V10 [board] that's almost ninety feet, blind (top view, 88 FT ruler) ----------
  X.whip(tThats, { zoom: 0.16 });
  X.board(BX.feetBoard, tThats, tL6, { label: '10 board: 88 feet blind (top view)', bg: '#5DBE4E', o: { dur: tL6 - tThats - 0.2 }, cam: X.KC(tThats, [[tThats, 540, 960, 1.0], [tL6, 540, 980, 1.05]], false) });
  // ---------- V11 the car drifts across the lane: POV half-lidded, the road slides, the red pickup ahead (car_v) ----------
  X.whip(tL6, { dx: -150 });
  X.shot(CV, tL6, tAnd6, { label: '11 the car drifts across the lane (POV, the pickup ahead)', so: { pov: true, pick: 1, t0: tL6 }, cam: X.KC(tL6, [[tL6, 820, 1480, 0.84], [tAnd6, 700, 1420, 0.98]]),
    fore: [layer(CV, 'dash'), carPovHands(CV, { t0: tL6, sleeve: CAST.hero.top, skin: CAST.hero.skin, slide: 0.12 })] });
  X.roll(tL6, tAnd6, -0.04);
  // ---------- V12 [board] and clips a pickup truck (HARD cut on the punch) ----------
  X.board(BX.clipBoard, tAnd6, tL7, { label: '12 board: he clips the pickup, starts to spin', bg: '#5DBE4E', diagram: false, o: { hitAt: tClips - tAnd6 + 0.05 }, cam: X.KC(tAnd6, [[tAnd6, 540, 960, 1.0], [tL7, 540, 960, 1.05]], false) });
  X.shake(tClips + 0.05, 26, 0.35);
  // ---------- V13 he spins off the road into a farm stand: the grandma farmer at her pumpkins, the headlights sweep at her, she ducks (yard_c) ----------
  const YC = 'yard_c', O13 = { see: tL7 - (tL7 - 0.6) + 0.35, duck: tStand - (tL7 - 0.6) - 0.1 }, T13 = tL7 - 0.6, p13 = standOn(X, YC, 'bed', 'farm221', 'farm221', O13, -1), z13 = X.headZ(p13, 420), bedT = pt(YC, 'bedTop');
  const patch = (cx, s, n = 7) => (g) => { for (let i = 0; i < n; i++) BX.pumpkin(g, cx + (i - (n - 1) / 2) * 105 * s + 12 * s * (i % 2), bedT[1] + 16 * s * (i % 2), (19 + 4 * ((i * 5) % 3)) * s, i, 0.15 * (i % 3 - 1)); };
  const sweep = (g, tl, v, t) => { const q = ss((t - tL7) / (tFull - tL7)), x = p13.hx + lerp(-900, 500, q) * (p13.r / 31), a = 0.35 + 0.5 * q; glow(g, x, p13.hy + 1.6 * p13.r, 700, 'rgba(255,250,210,0.95)', a); glow(g, x + 260 * p13.r / 31, p13.hy + 1.6 * p13.r, 600, 'rgba(255,250,210,0.95)', a); };
  X.whip(tL7, { dx: 150 });
  X.shot(YC, tL7, tFull, { label: '13 he spins toward the farm stand: the farmer looks up, ducks', cam: X.KC(tL7, [[tL7, p13.hx, p13.hy + 0.5 * p13.r, z13 * 0.94], [tFull, p13.hx, p13.hy + 0.55 * p13.r, z13 * 1.08]]),
    people: [X.who('farm', p13, [[T13, 'farm221', O13]])], fore: [layer(YC, 'bed'), patch(p13.hx, p13.r / 31), sweep] });
  X.shake(tStand + 0.1, 10, 0.4);
  // ---------- V14 [board] full of pumpkins: the sedan plows into the stand ----------
  X.whip(tFull, { zoom: 0.16 });
  X.board(BX.standBoard, tFull, tL8, { label: '14 board: the car plows into the pumpkin stand', bg: '#5AB8FF', diagram: false, o: { hitAt: 0.3 }, cam: X.KC(tFull, [[tFull, 540, 1000, 1.0], [tL8, 540, 1000, 1.05]], false) });
  X.shake(tFull + 0.32, 22, 0.35);
  // ---------- V15 the airbag hits him: profile, the airbag pops into his chest (car_s) ----------
  const T15 = tL8 - 0.3, O15 = { jolt: [tAirbag - T15 + 0.05], ex: 'shocked', exAt: [[tAirbag - T15 + 0.2, 'dizzy']] }, q15 = carDriver(X, CS, 'hero', 1, O15), p15 = q15.p, hub = pt(CS, 'hub');
  const bag = (g, tl, v, t) => { const k = ss((t - tAirbag - 0.05) / 0.12), r = p15.rh || p15.r; if (k <= 0) return; const C = X.jointAt(p15, 'drive', t - T15, O15, 'Hd'), cx = lerp(hub[0], C[0] + 1.3 * r, 0.55), cy = C[1] + 2.3 * r;
    g.save(); g.fillStyle = 'rgba(250,250,252,0.97)'; g.strokeStyle = INK; g.lineWidth = 0.07 * r; g.beginPath(); g.ellipse(cx, cy, 1.15 * r * k * (1 + 0.04 * sin(t * 30)), 0.95 * r * k, 0, 0, 7); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(160,170,190,0.7)'; g.lineWidth = 0.04 * r; g.beginPath(); g.ellipse(cx - 0.2 * r, cy - 0.1 * r, 0.6 * r * k, 0.45 * r * k, 0.4, 0.3, 2.4); g.stroke();
    for (let i = 0; i < 10; i++) glow(g, cx + 1.4 * r * cos(i * 0.7) * k, cy + 1.0 * r * sin(i * 0.9) * k, 0.4 * r, 'rgba(230,230,240,0.9)', 0.3 * (1 - ss((t - tAirbag) / 0.8))); g.restore(); };
  X.whip(tL8, { dx: -150 });
  X.shot(CS, tL8, tBut, { label: '15 the airbag hits him (profile)', cam: X.KC(tL8, [[tL8, p15.hx + 0.9 * p15.r, p15.hy + 1.5 * p15.r, z7 * 0.98], [tBut, p15.hx + 0.9 * p15.r, p15.hy + 1.45 * p15.r, z7 * 1.06]]),
    people: [X.who('me', p15, [[T15, 'drive', O15]])], fore: [layer(CS, 'console')] });
  X.tops(tL8, tBut, [bag]);
  X.shake(tAirbag + 0.05, 18, 0.3);
  // ---------- V16 but he climbs out okay: behind the hood, pumpkin bits on it, he dusts off, breathes out, smiles (street_a) ----------
  const O16 = { dust: 0.25, relief: tOkay - tBut }, p16 = standOn(X, SA, 'hood', 'hero', 'daze221', O16, 1), z16 = X.headZ(p16, 440);
  X.whip(tBut, { dx: 150 });
  X.shot(SA, tBut, tL9, { label: '16 but he climbs out okay (dusts off, relieved)', so: { lights: 0 }, cam: X.KC(tBut, [[tBut, p16.hx, p16.hy + (960 - 800) / z16, z16 * 0.96], [tL9, p16.hx, p16.hy + (960 - 800) / z16, z16 * 1.05]]),
    people: [X.who('me', p16, [[tBut, 'daze221', O16]])], fore: [layer(SA, 'car'), mess, smoke(hood[0], hood[1], 0.6 * p16.r / 31)] });
  // ---------- V17 a paramedic shines a light in his eyes: two-shot at the farm stand (the garden bed hides the legs), penlight beam (yard_c) ----------
  const pen = (pp, act, o, t0, tgt) => (g, tl, v, t) => { const c = X.jointAt(pp, act, t - t0, o, 'CF'), r = pp.rh || pp.r, E = tgt(t), a = Math.atan2(E[1] - c[1], E[0] - c[0]), on = ss((t - t0 - (o.at ?? 0) - 0.3) / 0.15) * (o.hitAt != null ? 1 - ss((t - t0 - o.hitAt) / 0.1) : 1);
    g.save(); g.translate(c[0], c[1]); g.rotate(a); g.fillStyle = '#C8CCD8'; g.strokeStyle = INK; g.lineWidth = 0.04 * r; g.beginPath(); g.roundRect(-0.15 * r, -0.06 * r, 0.5 * r, 0.12 * r, 0.05 * r); g.fill(); g.stroke(); g.restore();
    if (on > 0) { g.save(); g.globalAlpha = 0.45 * on; g.fillStyle = 'rgba(255,255,220,1)'; const tip = [c[0] + cos(a) * 0.35 * r, c[1] + sin(a) * 0.35 * r]; g.beginPath(); g.moveTo(tip[0], tip[1]); g.lineTo(E[0] + 0.22 * r * sin(a), E[1] - 0.22 * r * cos(a)); g.lineTo(E[0] - 0.22 * r * sin(a), E[1] + 0.22 * r * cos(a)); g.closePath(); g.fill(); g.restore(); glow(g, E[0], E[1], 0.6 * r, 'rgba(255,255,230,0.95)', 0.5 * on); } };
  const eyeIn = (pp, x, y) => [(x - pp.x) / (pp.sc * pp.f), (y - pp.y) / pp.sc];
  const p17 = standOn(X, YC, 'bed', 'hero', 'squint221', {}, 1), gap = 2.8 * (p17.rh || p17.r), T17 = tL9 - 0.2;
  const pM = X.place(YC, [p17.hx + gap, p17.hy + 0.15 * p17.r, ppm(YC, 'bedHead')], 'medic221', 'medic221', {}, 0.25, -1), E17 = [p17.hx + 0.35 * p17.r, p17.hy - 0.05 * p17.r];
  const O17 = { at: tShines - tL9 - 0.2, eye: eyeIn(pM, E17[0], E17[1]) };
  const zz17 = min(X.headZ(p17, 380), 1080 / (abs(pM.hx - p17.hx) + 4.6 * (p17.rh || p17.r))), cx17 = (p17.hx + pM.hx) / 2, cy17 = p17.hy + (960 - 860) / zz17;
  X.whip(tL9, { dx: -150 });
  X.shot(YC, tL9, tGag, { label: '17 a paramedic shines a light in his eyes (two-shot at the stand)', so: { lights: 1 }, cam: X.KC(tL9, [[tL9, cx17, cy17, zz17 * 0.96], [tGag, cx17, cy17, zz17 * 1.03]]),
    people: [X.who('me', p17, [[tL9 - 0.4, 'squint221', {}]]), X.who('medic', pM, [[T17, 'medic221', O17]])], fore: [layer(YC, 'bed'), patch(cx17, p17.r / 31, 8), pen(pM, 'medic221', O17, T17, () => E17)] });
  X.key(tL9, tGag, 'penlight', (t) => { const c = X.jointAt(pM, 'medic221', t - T17, O17, 'CF'), r = pM.rh || pM.r; return [c[0] - 0.4 * r, c[1] - 0.3 * r, c[0] + 0.4 * r, c[1] + 0.3 * r]; });
  // ---------- V18 THE GAG (hard cut, music stops): the reverse side, at the stand's counter piled with pumpkins: ACHOO right in her face (yard_b) ----------
  const YB = 'yard_b', T18 = tGag - 0.1, O18 = { at: tSnz9 - T18 + 0.12 }, p18 = standOn(X, YB, 'cook', 'hero', 'sneezeStand221', O18, 1), gap18 = 2.4 * (p18.rh || p18.r), grd = pt(YB, 'griddle');
  const pM2 = X.place(YB, [p18.hx + gap18, p18.hy + 0.15 * p18.r, ppm(YB, 'cookHead')], 'medic221', 'medic221', {}, 0.25, -1), E18 = [p18.hx + 0.35 * p18.r, p18.hy - 0.05 * p18.r];
  const O18m = { at: -1, eye: eyeIn(pM2, E18[0], E18[1]), hitAt: tSnz9 - T18 + 0.25 };
  const zz18 = X.headZ(p18, 400), cx18 = (p18.hx + pM2.hx) / 2, cy18 = p18.hy + (960 - 820) / zz18;
  const counter = (g) => { const s = p18.r / 31; for (let i = 0; i < 4; i++) BX.pumpkin(g, cx18 + (i < 2 ? -1 : 1) * (300 + 60 * (i % 2)) * s, grd[1] - 30 * s - 10 * s * (i % 2), (8 + 2 * (i % 2)) * s, i, 0.15 * (i % 3 - 1)); };
  const drops = (g, tl, v, t) => { const k = ss((t - tSnz9 - 0.3) / 0.2); if (k <= 0) return; const H = X.jointAt(pM2, 'medic221', t - T18, O18m, 'Hd'), r = pM2.rh || pM2.r;
    for (let i = 0; i < 9; i++) { const a = i * 0.8 + 0.3, d = 1.05 * r; g.fillStyle = 'rgba(225,245,255,0.9)'; g.beginPath(); g.arc(H[0] + cos(a) * d * 0.95, H[1] + sin(a) * d * 0.9 + 0.1 * r * k * (i % 3), 0.07 * r * k, 0, 7); g.fill(); } };
  X.shot(YB, tGag, END, { label: '18 gag: he sneezes right in her face (reverse side, at the counter)', cam: X.KC(tGag, [[tGag, cx18 + 0.3 * (p18.rh || p18.r), cy18, zz18 * 0.97], [END, cx18 + 0.45 * (p18.rh || p18.r), cy18, zz18 * 0.93]]),
    people: [X.who('me', p18, [[T18, 'sneezeStand221', O18]], { clipBelow: grd[1] }), X.who('medic', pM2, [[T18, 'medic221', O18m]], { clipBelow: grd[1] })], fore: [layer(YB, 'grill'), counter, pen(pM2, 'medic221', O18m, T18, () => E18)] });
  X.tops(tGag, END, [mist(p18, 'sneezeStand221', O18, T18, tSnz9 + 0.12, 1, 3), drops]);
  // ---------- plates ----------
  regPlate(CD, (g, tl, v, so, t) => { (SE[CD] || []).forEach((f) => f()); if (so.fast) for (let i = 0; i < 9; i++) { const y = 400 + 140 * i, x = ((t * 2600 + 377 * i) % 2400) - 400; g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 10; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 420, y); g.stroke(); } });
  regPlate(CN, () => (SE[CN] || []).forEach((f) => f()));
  regPlate(CS, () => (SE[CS] || []).forEach((f) => f()));
  regPlate(CV, (g, tl, v, so, t) => { if (so.sun) { const k = ss((t - tStraight) / 0.5); glow(g, 1060, 1050, 1300, 'rgba(255,255,235,1)', 0.95 * k); glow(g, 900, 1150, 260, 'rgba(255,220,150,0.9)', 0.5 * k); glow(g, 640, 1350, 160, 'rgba(160,220,255,0.9)', 0.4 * k); }
    if (so.pick) { const q = ss((t - so.t0) / 1.6); BX.pickupRear(g, lerp(far[0], near[0], 0.35 * q) - lerp(60, 230, q), lerp(far[1], near[1], 0.3 + 0.35 * q), lerp(150, 420, q)); } });
  regPlate(SA, (g, tl, v, so, t) => { if (so.lights) lights(g, t, 1620, 700); });
  regPlate(SB); regPlate(YB);
  regPlate(YC, (g, tl, v, so, t) => { if (so.lights) lights(g, t, 1620, 800); });
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  const lowCap = (t) => (t >= tL4 && t < tL5) || (t >= tThats && t < tL6);
  X.caps({ em: ['sneezed', 'killed', 'tunnel,', 'sun.', 'tickles', 'sneezes', 'shut', 'sixty', 'ninety', 'blind.', 'drifts', 'pickup', 'spins', 'pumpkins.', 'airbag', 'okay.', 'paramedic', 'light', 'face.'], yAt: (t) => (lowCap(t) ? 1700 : 1400) });
  X.sf(0.02, 'sneeze', -8); X.sf(tAlmost - 0.1, 'whoosh', -12); X.sf(tAlmost + 0.15, 'heartbeat', -12);
  X.sf(tStraight + 0.1, 'whoosh', -13); X.sf(tL3 + 0.75, 'zap', -16); X.sf(tSnz3 + 0.1, 'sneeze', -6);
  X.sf(tSlam + 0.1, 'thump', -14); X.sf(tL5 + 0.3, 'wind', -14); X.sf(tThats + 0.9, 'tick', -16); X.sf(tL6 + 0.5, 'heartbeat', -12);
  X.sf(tClips + 0.05, 'crush', -6); X.sf(tL7 + 0.4, 'strain', -14); X.sf(tFull + 0.32, 'crush', -6); X.sf(tFull + 0.45, 'boing', -14);
  X.sf(tAirbag + 0.05, 'pop', -6); X.sf(tShines + 0.2, 'tick', -16);
  X.sf(tGag, 'lowhit', -8); X.sf(tSnz9 + 0.12, 'sneeze', -5);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, tAlmost, 'room']] });
}
