// kit/wide/v3l234.js (W2a 12-18): s234 "What If You Stood Up Too Fast". From kit/lib/spec-skeleton.js (U1). Shot list: Videos\Powerbound\shorts-v3\READY-1218\s234-SHOTLIST.md.
// Real look (guyB, teal tee). Places: LIVING ROOM (living_a / living_orb / living_w / living_b / living_v), KITCHEN (kitchen_w / kitchen_f / kitchen_a, real scale: the hero at
// headM 0.45 so he is adult-size on the real floor), PORCH (yard_b: the pizza guy at the red door). Boards (kit/lib/boards234.js): five hours, blood, TV off, legs fold, top-down.
// Same-view plan: kitchen views alternate with boards/porch, kitchen_f -> kitchen_a at different spots (~54 deg); every cut on a word of the cloud take.
import { S0, ss, cl, lerp, glow, pt, layer, regPlate, clinicSeat, standOn, quad, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { reach, shoulderOf, holdAt, joints, legTo } from './people.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards234.js';
import { gameScreen } from '../lib/boards211.js';
const ANG = ['living_a', 'kitchen_w', 'living_orb', 'yard_b', 'living_w', 'living_b', 'living_v', 'kitchen_f', 'kitchen_e'];
const X = await S0('s234-stood-up-fast', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.s234 = { ...REAL_CAST.guyB, kind: 'tee', top: '#17C3B2', pants: '#2F4C82' };   // never change skin for a gag
CAST.pz234 = { ...REAL_CAST.guyE, kind: 'polo', top: '#E8473B', pants: '#24262E' };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const dot = (g, x, y, r, c) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); };
const padDraw = (g) => { rr(g, -6, -2.4, 12, 4.8, 2.2); g.fillStyle = '#1E1E22'; g.fill(); dot(g, -3.6, 1.6, 2, '#1E1E22'); dot(g, 3.6, 1.6, 2, '#1E1E22'); dot(g, 3.4, -0.6, 0.7, '#E8473B'); dot(g, 2.2, 0.4, 0.7, '#3AD86A'); g.fillStyle = 'rgba(120,190,255,0.9)'; g.fillRect(-1.2, -1.9, 2.4, 0.8); };
addProp('pad234', 6, 'w', { rot: 0, use: [0, 0], band: 3, draw: padDraw });
addProp('pizza234', 16, 'w', { rot: 0, use: [0, 0], band: 3, draw: B.pizzaDraw });
// ---------- acts ----------
const padHands = (P, j = 0) => { const S = shoulderOf(P); holdAt(P, 'F', 'pad234', [S[0] + 30, S[1] + 52 + j], 0); reach(P, 'B', [S[0] + 26, S[1] + 54 + j], 0.3); P.grips.push({ side: 'F', name: 'pad234' }); };
// gaming on the couch: thumbs mashing, leaning in
ACTIONS.game234 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }); P.lean += 0.08 + 0.02 * sin(t * 2.3); padHands(P, sin(t * 13) * 1.2); P.ex = o.ex || 'determined'; P.mouth = 0.1; P.head = 0.04 + 0.02 * sin(t * 2.1); return P; };
// the spring up off the couch (the sit-to-stand clip, fast); o.fling = the controller leaves his hands (drawn by the spec), arms swing out
ACTIONS.spring234 = (t, o = {}) => { const k = max(0, t) * (o.sp || 2.4), P = ACTIONS.standUp(k, { furn: false }); P.dx = 0;   // joints = drawn body (the camera follows Hd) P.ex = t > (o.dizzyAt ?? 99) ? 'tired' : 'shocked'; P.mouth = 0.4;
  const S = shoulderOf(P); if (o.fling != null && t > o.fling) { const a = ss((t - o.fling) / 0.25); reach(P, 'F', [S[0] + 30 + 16 * a, S[1] + 40 - 30 * a], 0.6); reach(P, 'B', [S[0] + 22, S[1] + 44 - 20 * a], 0.4); P.hF = 'open'; P.hB = 'open'; }
  else padHands(P, 0);
  if (t > (o.dizzyAt ?? 99)) { const d = ss((t - o.dizzyAt) / 0.4); P.lean += 0.08 * d * sin(t * 4); P.head += 0.1 * d * sin(t * 3); } return P; };
// standing, dizzy: a slow sway, eyes glazing, arms loose at the sides
ACTIONS.daze234 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), sw = sin(t * 3.4); P.lean += 0.1 * sw; P.head += 0.12 * sin(t * 2.6 + 0.6); P.rx += 3 * sw;
  reach(P, 'F', [S[0] + 18 + 6 * sw, S[1] + 52], 0.2); reach(P, 'B', [S[0] + 12 - 4 * sw, S[1] + 54], 0.2); P.ex = t > (o.glaze ?? 0.8) ? 'tired' : 'shocked'; P.mouth = 0.35; return P; };
// staggering in, the front hand out for the chair back (o.tgt = rig coords)
ACTIONS.stagger234 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), sw = sin(t * 5); P.lean += 0.16 + 0.07 * sw; P.rx += 4 * sw; P.head += 0.15;
  reach(P, 'F', o.tgt || [S[0] + 44, S[1] + 34], 0.6); P.hF = 'open'; reach(P, 'B', [S[0] + 14, S[1] + 52], 0.2); P.ex = 'tired'; P.mouth = 0.4; return P; };
// the palm slaps the wall at shoulder height and drags down
ACTIONS.wall234 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss(t / 0.25), dr = 16 * ss((t - 0.6) / 0.8); P.lean += 0.2 * k; P.head += 0.18 * k;
  reach(P, 'F', [S[0] + 48, S[1] - 6 + dr], 0.9); P.hF = 'open'; reach(P, 'B', [S[0] + 10, S[1] + 52], 0.2); P.ex = 'tired'; P.mouth = 0.45; return P; };
// the fall back onto the floor (people.js fall), eyes shut once he is down
ACTIONS.fall234 = (t, o = {}) => { const at = o.at ?? 0; if (t < at) { const P = ACTIONS.daze234(t + 2, {}); P.ex = 'tired'; return P; } const P = ACTIONS.fall(t - at, {}); P.ex = t - at > 0.5 ? 'asleep' : 'shocked'; P.mouth = 0.3; return P; };
// out cold on the floor (the fall's end pose); o.wake = eyes open
ACTIONS.out234 = (t, o = {}) => { const P = ACTIONS.fall(3 + 0.4 * max(0, t), {}); legTo(P, 'F', [P.rx + 44, -1]); legTo(P, 'B', [P.rx + 58, -1]);   // knees up (a shorter, readable shape)
  P.ex = t > (o.wake ?? 99) ? (t > o.wake + 0.6 ? 'curious' : 'shocked') : 'asleep'; P.mouth = 0.12; return P; };
// the pizza guy: the box in his back hand, the front fist knocking
ACTIONS.knock234 = (t, o = {}) => { const P = ACTIONS.stand(t, {}), S = shoulderOf(P), per = o.per || 0.38, k = max(0, sin((t / per) * 2 * PI));
  holdAt(P, 'B', 'pizza234', [S[0] - 4, S[1] + 46], 0); P.grips.push({ side: 'B', name: 'pizza234' });
  reach(P, 'F', [S[0] + 30 + 12 * k, S[1] + 2], 1.4); P.hF = 'fist'; P.ex = o.ex || 'flat'; P.mouth = o.mouth ?? 0.1; P.lean += o.lean || 0; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const J = (p, act, o, t0, name) => (t) => X.jointAt(p, act, t - t0, o, name);
  // ---- word times (cloud take, exact) ----
  const tPassed = w(1, 'passed') - 0.05, tHere = w(1, "Here's") - 0.05, tFive = w(2, 'couch') - 0.05 + 0.33, tWhen = w(2, 'when') - 0.05, tL3 = w(3, 'He') - 0.05, tJumps = w(3, 'jumps'), tUp3 = w(3, 'up');
  const tL4 = w(4, 'His') - 0.05, tAnd4 = w(4, 'and') - 0.05, tL5 = w(5, 'His') - 0.05, tTurned = w(5, 'turned') - 0.05, tStum = w(6, 'stumbles') - 0.05, tGrab = w(6, 'grabbing') - 0.05;
  const tThen = w(7, 'Then') - 0.05, tFold = w(7, 'fold'), tHe7 = w(7, 'he') - 0.05, tFloor = w(7, 'floor'), tFor = w(8, 'For') - 0.05, tHes = w(8, "he's") - 0.05, tL9 = w(9, 'He') - 0.05, tWakes = w(9, 'wakes');
  const tGag = w(9, 'pizza') - 0.16;   // 'The' (26.62); w(9,'The') matches the earlier 'the' (24.85)
  // ---------- V1 FRAME 0: he springs up off the couch, controller in hand (living_a), mid-rise at frame 0 ----------
  const LA = 'living_a', S1 = { sp: 2.2 }, p1 = X.place(LA, 'couchHip2', 's234', 'spring234', S1, 0.25, -1, { by: 'hip' }), z1 = X.headZ(p1, 400);
  const follow = (p, act, o, t0, ts, z, dy = 1.3) => ts.map(([t, k]) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'); return [t, h[0], h[1] + dy * p.r, z * k]; });
  X.shot(LA, 0, tPassed, { label: '1 he springs up off the couch', cam: X.KC(0, follow(p1, 'spring234', S1, -0.3, [[0, 0.98], [0.5, 1.0], [tPassed, 1.04]], z1)),
    people: [X.who('me', p1, [[-0.3, 'spring234', S1]])], fore: [layer(LA, 'table')] });
  // ---------- V2 he passed out: flash-forward, flat on the kitchen floor (kitchen_w) ----------
  const KW = 'kitchen_w', SPOT = [-0.6, 0.087, -0.9], HM = 0.45, pL = X.place(KW, SPOT, 's234', 'out234', {}, HM, 1, { by: 'hip' }), zL = X.headZ(pL, 300), lie = (p, act, o, tt) => { const Q = ['Hd', 'S', 'H', 'KF', 'AF', 'AB', 'CF', 'CB'].map((n) => X.jointAt(p, act, tt, o, n)), h = Q[0], xs = Q.map((q) => q[0]).concat([h[0] - 1.1 * p.r, h[0] + 1.1 * p.r]), ys = Q.map((q) => q[1]).concat([h[1] - 1.1 * p.r, h[1] + 1.1 * p.r]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys);
    return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, z: min(X.headZ(p, 310), 1040 / (x1 - x0)) }; }, mL = lie(pL, 'out234', {}, 3);
  X.whip(tPassed, { dx: 150 });
  X.shot(KW, tPassed, tHere, { label: '2 passed out on the kitchen floor', cam: X.KC(tPassed, [[tPassed, mL.cx, mL.cy, mL.z * 0.99], [tHere, mL.cx, mL.cy, mL.z * 1.03]]),
    people: [X.who('me', pL, [[tPassed - 3, 'out234', {}]])] });
  // ---------- V3 ORBIT: gaming on the couch (living_orb, ~56 deg around him) ----------
  const LO = 'living_orb', OR = X.orbit(LO, tHere, tFive, { yaw0: 0.15 }), q3 = seated(LO, 'couchHip2', 's234', 'game234'), p3 = q3.p, z3 = X.headZ(p3, 400);
  X.whip(tHere, { dx: -150 });
  X.shot(LO, tHere, tFive, { label: '3 gaming on the couch (orbit)', so: OR.so, cam: X.KC(tHere, [[tHere, p3.hx + 0.3 * p3.r, p3.hy + 1.6 * p3.r, z3 * 0.96], [tFive, p3.hx + 0.4 * p3.r, p3.hy + 1.7 * p3.r, z3 * 1.02]]),
    people: [{ ...X.who('me', p3, [[tHere - 2, 'game234', q3.o]], { clipBelow: p3.hy + 3.2 * p3.r }), yawAt: OR.yawAt }] });
  // ---------- V4 [board] five hours ----------
  X.whip(tFive, { zoom: 0.16 });
  X.board(B.fiveBoard, tFive, tWhen, { label: '4 board: five hours', bg: '#5A34C0', cam: X.KC(tFive, [[tFive, 540, 960, 1.0], [tWhen, 540, 940, 1.07]], false) });
  // ---------- V5 the pizza guy knocks (yard_b, the red door) ----------
  const YB = 'yard_b', pZ = X.place(YB, [0.74, 0.9, 2.6], 'pz234', 'knock234', {}, 0.25, 1), zZ = X.headZ(pZ, 400), doorP = pt(YB, 'door');
  const boxKey = (p, act, o, t0) => (t) => { const h = X.jointAt(p, act, t - t0, o, 'CB'), s = 1.4 * p.r; return [h[0] - s, h[1] - 0.5 * s, h[0] + s, h[1] + 0.5 * s]; };
  X.whip(tWhen, { dx: 150 });
  X.shot(YB, tWhen, tL3, { label: '5 the pizza guy knocks', cam: X.KC(tWhen, [[tWhen, pZ.hx + 0.9 * pZ.r, pZ.hy + 1.5 * pZ.r, zZ * 0.96], [tL3, pZ.hx + 0.9 * pZ.r, pZ.hy + 1.45 * pZ.r, zZ * 1.03]]),
    people: [X.who('pz', pZ, [[tWhen - 0.2, 'knock234', {}]], { clipBelow: pZ.hy + 3.4 * pZ.r })], fore: [layer(YB, 'grill')] });
  X.key(tWhen, tL3, 'pizza', boxKey(pZ, 'knock234', {}, tWhen - 0.2));
  // ---------- V6 he jumps straight up off the couch (living_w, the high side), the controller flies ----------
  const LW = 'living_w', S6 = { sp: 2.6, fling: tUp3 - (tJumps - 0.15) }, p6 = X.place(LW, 'couchHip2', 's234', 'spring234', S6, 0.25, -1, { by: 'hip' }), z6 = X.headZ(p6, 380), t6 = tJumps - 0.15;
  const padFly = (p, t0, tf) => (g, tl, v, t) => { if (t < tf) return; const k = t - tf, h0 = X.jointAt(p, 'spring234', tf - t0, S6, 'CF'), x = h0[0] - 260 * k * p.r / 31, y = h0[1] - 520 * k * p.r / 31 + 900 * k * k * p.r / 31;
    g.save(); g.translate(x, y); g.rotate(k * 9); g.scale(p.r / 9, p.r / 9); padDraw(g); g.restore(); };
  X.whip(tL3, { dx: -150 });
  X.shot(LW, tL3, tL4, { label: '6 he jumps straight up, the controller flies', cam: X.KC(tL3, follow(p6, 'spring234', S6, t6, [[tL3, 0.97], [tJumps + 0.35, 1.0], [tL4, 1.04]], z6)),
    people: [X.who('me', p6, [[t6, 'spring234', S6]])], fore: [layer(LW, 'table'), padFly(p6, t6, tUp3)] });
  // ---------- V7 [board] his blood rushes down to his legs ----------
  X.whip(tL4, { zoom: 0.16 });
  X.board(B.bloodBoard, tL4, tAnd4, { label: '7 board: the blood drops into his legs', bg: '#6A3FD8', cam: X.KC(tL4, [[tL4, 540, 960, 1.0], [tAnd4, 540, 1000, 1.08]], false) });
  // ---------- V8 his brain runs short: standing by the couch, swaying, eyes glazing (living_b) ----------
  const LB = 'living_b', p8 = standOn(X, LB, 'behind', 's234', 'daze234', {}, 1), z8 = X.headZ(p8, 400), hip8 = X.jointAt(p8, 'daze234', 0, {}, 'H')[1] + 0.3 * p8.r;
  X.whip(tAnd4, { dx: 150 });
  X.shot(LB, tAnd4, tL5, { label: '8 his brain runs short (swaying, eyes glaze)', cam: X.KC(tAnd4, [[tAnd4, p8.hx + 0.2 * p8.r, p8.hy + 1.3 * p8.r, z8 * 0.97], [tL5, p8.hx + 0.2 * p8.r, p8.hy + 1.25 * p8.r, z8 * 1.05]]),
    people: [X.who('me', p8, [[tAnd4, 'daze234', { glaze: 0.6 }]], { clipBelow: hip8 })], fore: [layer(LB, 'couch')] });
  // ---------- V9 his vision goes black: POV on the TV, the room tunnels in (living_v) ----------
  const LV = 'living_v', TQ = quad(LV, 'tv'), tx0 = min(TQ[0][0], TQ[3][0]), ty0 = min(TQ[0][1], TQ[1][1]), tw = max(TQ[1][0], TQ[2][0]) - tx0, th = max(TQ[2][1], TQ[3][1]) - ty0, tcx = tx0 + tw / 2, tcy = ty0 + th / 2;
  const tunnel = (g, tl, v, t) => { const k = ss((t - tL5) / (tTurned - tL5)), R = lerp(1500, 520, k), gr = g.createRadialGradient(tcx, tcy, R * 0.35, tcx, tcy, R); gr.addColorStop(0, 'rgba(18,8,36,0)'); gr.addColorStop(1, 'rgba(30,14,60,0.62)'); g.fillStyle = gr; g.fillRect(-2000, -2000, 6000, 7000); };
  X.whip(tL5, { dx: -150 });
  X.shot(LV, tL5, tTurned, { label: '9 his vision goes black (POV on the TV)', so: { game: tL5 - 1 }, cam: X.KC(tL5, [[tL5, tcx, tcy + 200, 0.95], [tL5 + 0.6, tcx + 30, tcy + 180, 0.99], [tTurned, tcx - 20, tcy + 160, 1.04]]), fore: [tunnel] });
  X.key(tL5, tTurned, 'tv', () => [tx0, ty0, tx0 + tw, ty0 + th]);
  // ---------- V10 [board] like someone turned off the TV ----------
  X.whip(tTurned, { zoom: 0.16 });
  X.board(B.tvOffBoard, tTurned, tStum, { label: '10 board: the TV switches off', bg: '#4A2AA8', cam: X.KC(tTurned, [[tTurned, 540, 900, 1.0], [tStum, 540, 880, 1.06]], false) });
  // ---------- V11 he stumbles into the kitchen, reaching for the chair (kitchen_f) ----------
  const KF = 'kitchen_f', cb = pt(KF, 'chairBack'), p11 = X.place(KF, [-1.45, 1.49, -0.7], 's234', 'stagger234', {}, HM, 1), z11 = X.headZ(p11, 380);
  const tgt11 = [(cb[0] - p11.x) / (p11.sc * p11.f), (cb[1] - p11.y) / p11.sc], ST = { tgt: tgt11 };
  X.whip(tStum, { dx: 150 });
  X.shot(KF, tStum, tGrab, { label: '11 he stumbles into the kitchen', cam: X.KC(tStum, [[tStum, p11.hx - 0.2 * p11.r, p11.hy + 1.6 * p11.r, z11 * 0.95], [tGrab, p11.hx - 0.2 * p11.r, p11.hy + 1.5 * p11.r, z11 * 1.02]]),
    people: [X.who('me', p11, [[tStum - 0.3, 'stagger234', ST]])], fore: [layer(KF, 'chair')] });
  // ---------- V12 grabbing at the wall: his palm slaps the tiles by the counter (kitchen_a) ----------
  const KA = 'kitchen_e', p12 = X.place(KA, [0.45, 1.49, -1.55], 's234', 'wall234', {}, 0.3, -1), z12 = X.headZ(p12, 400);
  X.whip(tGrab, { dx: -150 });
  X.shot(KA, tGrab, tThen, { label: '12 his palm slaps the wall', cam: X.KC(tGrab, [[tGrab, p12.hx - 0.9 * p12.r, p12.hy + 1.3 * p12.r, z12 * 0.97], [tThen, p12.hx - 0.9 * p12.r, p12.hy + 1.4 * p12.r, z12 * 1.03]]),
    people: [X.who('me', p12, [[tGrab - 0.05, 'wall234', {}]], { clipBelow: p12.hy + 4.2 * p12.r })] });
  // ---------- V13 [board] then his legs fold ----------
  X.whip(tThen, { zoom: 0.16 });
  X.board(B.legsBoard, tThen, tHe7, { label: '13 board: his legs fold', bg: '#F2A62A', o: { foldAt: 0.3 }, cam: X.KC(tThen, [[tThen, 540, 960, 1.0], [tHe7, 540, 1060, 1.08]], false) });
  // ---------- V14 and he hits the floor (kitchen_w, the same spot as V2): the fall, a shake on 'floor' ----------
  const FA = { at: tFloor - 0.6 - tHe7 }, p14 = X.place(KW, [SPOT[0], 0.71, SPOT[2]], 's234', 'fall234', FA, HM, 1, { by: 'hip' }), z14 = X.headZ(p14, 300);
  X.shake(tFloor + 0.04, 24, 0.4);
  const m14 = lie(p14, 'fall234', FA, 3);
  X.shot(KW, tHe7, tFor, { label: '14 he hits the floor', cam: X.KC(tHe7, [[tHe7, (p14.chest[0] + m14.cx) / 2, p14.chest[1] + 0.6 * p14.r, z14 * 0.95], [tFloor, m14.cx, (p14.chest[1] + m14.cy) / 2, m14.z * 0.98], [tFor, m14.cx, m14.cy, m14.z * 1.04]]),
    people: [X.who('me', p14, [[tHe7, 'fall234', FA]])] });
  // ---------- V15 for a few seconds: the pizza guy waits, knocks again (yard_b, wider) ----------
  const K15 = { per: 0.5, ex: 'flat' }, z15 = X.headZ(pZ, 330);
  X.whip(tFor, { dx: 150 });
  X.shot(YB, tFor, tHes, { label: '15 for a few seconds (the pizza guy waits)', cam: X.KC(tFor, [[tFor, pZ.hx + 1.4 * pZ.r, pZ.hy + 1.5 * pZ.r, z15 * 0.97], [tHes, pZ.hx + 1.4 * pZ.r, pZ.hy + 1.5 * pZ.r, z15 * 1.03]]),
    people: [X.who('pz', pZ, [[tFor - 0.3, 'knock234', K15]], { clipBelow: pZ.hy + 3.4 * pZ.r })], fore: [layer(YB, 'grill')] });
  X.key(tFor, tHes, 'pizza', boxKey(pZ, 'knock234', K15, tFor - 0.3));
  // ---------- V16 [board] he's out cold: straight down on the kitchen floor, the cat pads in ----------
  X.whip(tHes, { zoom: 0.16 });
  X.board(B.topBoard, tHes, tL9, { label: "16 board: he's out cold (top-down), the cat comes", bg: '#D8342E', o: { catAt: 0.2 }, cam: X.KC(tHes, [[tHes, 540, 960, 1.04], [tL9, 540, 960, 1.0]], false) });
  // ---------- V17 he wakes up with the cat on his chest (kitchen_f, low) ----------
  const W17 = { wake: tWakes + 0.05 - tL9 }, p17 = X.place(KF, [-1.5, 0.058, -1.4], 's234', 'out234', W17, 0.3, 1, { by: 'hip' }), z17 = X.headZ(p17, 330);
  const m17 = lie(p17, 'out234', W17, 0);
  const chest17 = (t) => { const S = X.jointAt(p17, 'out234', t - tL9, W17, 'S'), H = X.jointAt(p17, 'out234', t - tL9, W17, 'H'); return [lerp(S[0], H[0], 0.4), lerp(S[1], H[1], 0.4)]; };
  const catS = 1.7 * p17.r / 200, catOn = (g, tl, v, t) => { const c = chest17(t); B.cat234(g, c[0], c[1] - 0.25 * p17.r, catS, t, { look: -0.6 }); };
  X.whip(tL9, { dx: -150 });
  X.shot(KF, tL9, tGag, { label: '17 he wakes up, the cat sitting on his chest', cam: X.KC(tL9, [[tL9, m17.cx, m17.cy - 0.8 * p17.r, m17.z * 0.98], [tGag, m17.cx, m17.cy - 0.8 * p17.r, m17.z * 1.06]]),
    people: [X.who('me', p17, [[tL9, 'out234', W17]])], fore: [catOn] });
  X.key(tL9, tGag, 'cat', (t) => { const c = chest17(t), s = catS * 200; return [c[0] - 0.45 * s, c[1] - 0.25 * p17.r - s, c[0] + 0.45 * s, c[1] - 0.25 * p17.r]; });
  // ---------- V18 THE GAG (hard cut, music stops, low hit): the pizza guy is STILL knocking, fed up (yard_b close) ----------
  const K18 = { per: 0.3, ex: 'angry', mouth: 0.3, lean: 0.06 }, z18 = X.headZ(pZ, 440);
  X.shot(YB, tGag, END, { label: '18 gag: the pizza guy is still knocking', cam: X.KC(tGag, [[tGag, pZ.hx + 0.7 * pZ.r, pZ.hy + 1.2 * pZ.r, z18 * 0.98], [END, pZ.hx + 0.7 * pZ.r, pZ.hy + 1.15 * pZ.r, z18 * 1.05]]),
    people: [X.who('pz', pZ, [[tGag - 0.4, 'knock234', K18]], { clipBelow: pZ.hy + 3.4 * pZ.r })], fore: [layer(YB, 'grill')] });
  X.key(tGag, END, 'pizza', boxKey(pZ, 'knock234', K18, tGag - 0.4));
  // ---------- plates: living details ----------
  regPlate(LV, (g, tl, v, so, t) => { gameScreen(g, tx0, ty0, tw, th, so.game != null ? t - so.game : 0, { dieAt: 99 }); glow(g, tcx, tcy, 0.8 * tw, 'rgba(120,180,255,0.6)', 0.35); });
  regPlate(YB, (g, tl, v, so, t) => { glow(g, doorP[0], doorP[1] - 300, 260, 'rgba(255,230,170,0.6)', 0.35); });
  regPlate(LO, () => (SE[LO] || []).forEach((f) => f()));
  for (const a of [LA, KW, LW, LB, KF, KA]) regPlate(a);
  // ---------- captions + sound ----------
  X.caps({ em: ['fast,', 'passed', 'gaming', 'five', 'pizza', 'jumps', 'blood', 'legs,', 'brain', 'black,', 'tv.', 'stumbles', 'wall.', 'fold,', 'floor.', 'cold.', 'cat', 'chest.', 'still', 'knocking.'], yAt: () => 1400 });
  X.sf(0.05, 'whoosh', -14); X.sf(tPassed - 0.1, 'whoosh', -12); X.sf(tPassed + 0.1, 'thump', -14);
  for (let i = 0; i < 3; i++) X.sf(tWhen + 0.35 + i * 0.38, 'thump', -14);
  X.sf(tJumps, 'whoosh', -11); X.sf(tL4 - 0.1, 'whoosh', -12); X.sf(tL4 + 0.4, 'heartbeat', -14); X.sf(tL5 + 0.2, 'heartbeat', -14);
  X.sf(tTurned + 0.35, 'zap', -14); X.sf(tGrab + 0.15, 'thump', -12); X.sf(tFloor + 0.04, 'thump', -6); X.sf(tFloor + 0.06, 'lowhit', -12);
  for (let i = 0; i < 2; i++) X.sf(tFor + 0.2 + i * 0.5, 'thump', -16);
  X.sf(tGag, 'lowhit', -8); for (let i = 0; i < 4; i++) X.sf(tGag + 0.3 + i * 0.3, 'thump', -12);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, tPassed, 'room']] });
}
