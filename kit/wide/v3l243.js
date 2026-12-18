// kit/wide/v3l243.js (W2g 12-18): s243 "What If You Stopped Brushing Your Teeth". From kit/lib/spec-skeleton.js (U1). Shot list: Videos\Powerbound\shorts-v3\READY-1218\s243-SHOTLIST.md.
// Real look: hero guyC (coral tee), little brother kidA (recolored to match the family: s4 skin, black hair), doctor docA. Places: bathroom (bath_m / bath_m_night), ER (er2_a / er2_b),
// living room (living_orb orbit), backyard cookout (yard_a / yard_b), bedroom (bed_teen_a / _a_dark / _b_dark / _s_dark). Boards: kit/lib/boards243.js (brush, cavity, neck x2, timer).
// Every cut hangs on a word of the cloud take (X.w). No skin change (the jaw = a skin-colored swelling + a red flush).
import { S0, ss, cl, lerp, glow, pt, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN, HAIRC } from '../lib/real.js';
import { reach, shoulderOf, headOf, holdAt } from './people.js';
import { addProp } from '../lib/acts.js';
import * as BX from '../lib/boards243.js';
const ANG = ['bath_m', 'er2_a', 'living_orb', 'yard_a', 'yard_b', 'bed_teen_a', 'bed_teen_a_dark', 'bath_m_night', 'living_b', 'er2_b'];
const X = await S0('s243-stopped-brushing-teeth', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyC, kind: 'tee', top: '#F25C54', pants: '#2A3E6A' };   // never change skin for a gag
CAST.bro243 = { ...REAL_CAST.kidA, skin: SKIN.s4, hairCol: HAIRC.black, brow: HAIRC.black, freckles: 0, kind: 'tee', top: '#3FB8F0', pants: '#2A2E5A' };
CAST.doc243 = { ...REAL_CAST.docA };
const R = 31;   // rig head radius (rig units)
addProp('pad243', 6, 'w', { rot: 0, use: [0, 0], band: 3, draw: BX.padDraw243 });
// ---------- acts ----------
// V1: holds his toothbrush at his chest, shrugs, drops it into the cup (o.cup = rig coords), lets go (o.rel), grins
ACTIONS.brush243 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'flat' }), S = shoulderOf(P), d = o.drop ?? 0.5, k = ss((t - d) / 0.45), rel = t > d + 0.5;
  if (!rel) { const C0 = [S[0] + 30 + 10 * sin(t * 7), S[1] + 34 - 7 * sin(t * 5)], C1 = o.cup ? [o.cup[0], o.cup[1] - 34] : [S[0] + 50, S[1] + 80]; reach(P, 'F', [lerp(C0[0], C1[0], k), lerp(C0[1], C1[1], k)], 0.2); P.hF = 'grip'; P.ex = t < d ? 'flat' : 'curious'; }
  else { const b = ss((t - d - 0.5) / 0.4), C1 = o.cup ? [o.cup[0], o.cup[1] - 34] : [S[0] + 50, S[1] + 80]; reach(P, 'F', [lerp(C1[0], S[0] + 18, b), lerp(C1[1], S[1] + 54, b)], 0.2); P.hF = 'open'; P.ex = 'happy'; P.mouth = 0.3; }
  reach(P, 'B', [S[0] + 12, S[1] + 54], 0.2); P.head += 0.08 * sin(t * 6); P.lean += 0.05 * sin(t * 3.2); return P; };
// V3 orbit: lazy on the couch gaming
ACTIONS.game243 = (t, o = {}) => { const P = ACTIONS.seated(t, { furn: false }); P.lean += 0.06 + 0.02 * sin(t * 2.3); const S = shoulderOf(P), j = sin(t * 13) * 1.2;
  holdAt(P, 'F', 'pad243', [S[0] + 30, S[1] + 52 + j], 0); reach(P, 'B', [S[0] + 26, S[1] + 54 + j], 0.3); P.grips.push({ side: 'F', name: 'pad243' }); P.ex = 'happy'; P.mouth = 0.15 + 0.1 * abs(sin(t * 5)); P.head = 0.03 + 0.06 * sin(t * 4.4); P.lean += 0.05 * sin(t * 3); return P; };
// a hand on the jaw on his front side (outer ring of the head, never over the eyes); o.seated
ACTIONS.jaw243 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'pain', seated: o.seated }), Hd = headOf(P), S = shoulderOf(P), k = ss((t - (o.at ?? 0.15)) / 0.3);
  reach(P, 'F', [lerp(S[0] + 22, Hd[0] + 1.0 * R + 3 * sin(t * 8), k), lerp(S[1] + 54, Hd[1] + 0.75 * R + 3 * cos(t * 8), k)], 0); P.hF = 'palm'; reach(P, 'B', [S[0] + 12, S[1] + 54], 0.2);
  P.ex = 'pain'; P.mouth = 0.15 + 0.1 * abs(sin(t * 6)); P.head += 0.05 * k + 0.05 * sin(t * 2.6); P.lean += 0.05 * sin(t * 3); return P; };
// V10: at the mirror, the jaw swells (drawn by the spec); shocked on o.at, the hand comes up to the swollen jaw
ACTIONS.mirror243 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'curious' }), Hd = headOf(P), S = shoulderOf(P), k = ss((t - (o.at ?? 0.8)) / 0.35);
  reach(P, 'F', [lerp(S[0] + 20, Hd[0] + 1.05 * R, k), lerp(S[1] + 54, Hd[1] + 0.8 * R, k)], 0); P.hF = k > 0.5 ? 'palm' : 'open'; reach(P, 'B', [S[0] + 12, S[1] + 54], 0.2);
  P.ex = t > (o.at ?? 0.8) ? 'shocked' : 'curious'; P.mouth = 0.1 + 0.35 * k; P.head += 0.06 * sin(t * 4); P.lean += 0.04 * sin(t * 2.5); return P; };
// V12: seated on the bed at night, a hand on the swollen side of his neck
ACTIONS.neck243 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'pain', seated: 1 }), Hd = headOf(P), S = shoulderOf(P), br = sin(t * 5);
  reach(P, 'F', [Hd[0] + 0.85 * R, Hd[1] + 1.45 * R + 2 * br], 0); P.hF = 'palm'; reach(P, 'B', [S[0] + 14, S[1] + 56], 0.2); P.lean += 0.06 + 0.07 * sin(t * 3); P.head += 0.05 * sin(t * 3); P.mouth = 0.25 + 0.1 * br; return P; };
// V13: lying in bed, mouth wide, heaving (no hands)
ACTIONS.gaspBed243 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: 'scared' }); P.ex = 'scared'; P.mouth = 0.55 + 0.25 * abs(sin(t * 6)); P.head = 0.04 * sin(t * 6); return P; };
// V14: sitting up on the bed edge, gasping, the front hand at his throat, the back hand on his knee
ACTIONS.sitGasp243 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'scared', seated: 1 }), Hd = headOf(P), S = shoulderOf(P), br = abs(sin(t * 6));
  P.lean += 0.12 + 0.04 * br; reach(P, 'F', [Hd[0] + 0.55 * R, Hd[1] + 1.55 * R], 0); P.hF = 'palm'; reach(P, 'B', [S[0] + 30, S[1] + 62], 0.3); P.hB = 'open'; P.ex = 'scared'; P.mouth = 0.5 + 0.3 * br; return P; };
// V13/V14: standing, gasping, the front hand on the side of his neck (the neck243 target: a natural elbow), leaning
ACTIONS.standGasp243 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'scared' }), Hd = headOf(P), S = shoulderOf(P), br = abs(sin(t * 4.5));
  P.lean += (o.lean ?? 0.08) + 0.06 * br; P.head += 0.07 * sin(t * 4.5); reach(P, 'F', [Hd[0] + (o.tx ?? 0.85) * R, Hd[1] + 1.45 * R + 2 * br], 0); P.hF = 'palm'; reach(P, 'B', [S[0] + 14, S[1] + 56], 0.2); P.ex = 'scared'; P.mouth = 0.55 + 0.3 * br; return P; };
// ER: on the pillow, the head tossing (o.calm = smaller)
ACTIONS.erToss243 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: o.ex || 'tired', lookAt: [[0, 0]] }), a = o.calm ? 0.06 : 0.12; P.ex = o.ex || 'tired'; P.head += a * sin(t * 3); P.mouth = 0; return P; };
// V18: the little brother scrubs (the brush is drawn by the spec at his front hand, the head of it at his mouth corner)
ACTIONS.scrub243 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { ex: 'determined' }), Hd = headOf(P), S = shoulderOf(P), sc = sin(t * 19);
  reach(P, 'F', [Hd[0] + 1.25 * R + 8 * sc, Hd[1] + 0.95 * R + 2 * sc], 0); P.lean += 0.03 * sin(t * 9); P.hF = 'grip'; reach(P, 'B', [S[0] + 12, S[1] + 54], 0.2); P.ex = 'determined'; P.mouth = 0.3; P.head += 0.04 * sc; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1, hm = 0.25) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, hm, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const J = (p, act, o, t0, name) => (t) => X.jointAt(p, act, t - t0, o, name);
  const brushAt = (g, x, y, a, s, foam = 0) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); BX.brushDraw(g); g.restore(); };
  const throb = (p, act, o, t0, side = 1, k0 = 0) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'), r = p.rh || p.r, pu = 0.5 + 0.5 * sin(t * 12), x = h[0] + side * p.f * 0.72 * r, y = h[1] + 0.78 * r;
    glow(g, x, y, (0.4 + 0.1 * pu) * r, 'rgba(255,40,40,0.9)', 0.45); for (let i = 0; i < 2; i++) { const rr = r * (0.18 + ((t * 1.6 + i * 0.5) % 1) * 0.3); g.strokeStyle = `rgba(255,60,60,${0.8 * (1 - (rr / r - 0.18) / 0.3)})`; g.lineWidth = 0.07 * r; g.beginPath(); g.arc(x, y, rr, 0, 7); g.stroke(); } };
  const puff = (p, act, o, t0, tA) => (g, tl, v, t) => { const k = ss((t - tA) / 0.5); if (k <= 0) return; const h = X.jointAt(p, act, t - t0, o, 'Hd'), r = p.rh || p.r, sk = CAST.hero.skin, x = h[0] + p.f * 0.62 * r, y = h[1] + 0.48 * r;
    g.save(); const gr = g.createRadialGradient(x - 0.1 * r * p.f, y - 0.1 * r, 0.05 * r, x, y, 0.5 * r * k); gr.addColorStop(0, sk); gr.addColorStop(0.75, sk); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, 0.46 * r * k, 0.4 * r * k, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(40,20,10,0.55)'; g.lineWidth = 0.04 * r; g.beginPath(); g.ellipse(x + 0.06 * r * p.f, y + 0.04 * r, 0.44 * r * k, 0.38 * r * k, 0, -0.2 * PI, 0.75 * PI); g.stroke();
    glow(g, x, y, 0.5 * r * k, 'rgba(255,60,50,0.9)', 0.3 * k); g.restore(); };
  const neckGlow = (p, act, o, t0) => (g, tl, v, t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'), r = p.rh || p.r, pu = 0.5 + 0.5 * sin(t * 9); glow(g, h[0] + 0.2 * r * p.f, h[1] + 1.25 * r, (0.6 + 0.1 * pu) * r, 'rgba(255,40,40,0.9)', 0.5); };
  const maskOn = (p, act, o, t0) => (g, n1, n2, t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'), r = p.rh || p.r, br = 0.5 + 0.5 * sin(t * 2.2); g.save(); g.translate(h[0] + 0.05 * r, h[1] + 0.32 * r);
    g.lineWidth = 0.08 * r; g.strokeStyle = '#3A4A6A'; g.beginPath(); g.moveTo(-0.3 * r, -0.05 * r); g.lineTo(-0.95 * r, -0.25 * r); g.moveTo(0.3 * r, -0.05 * r); g.lineTo(0.95 * r, -0.25 * r); g.stroke();
    g.strokeStyle = '#8AA4C8'; g.lineWidth = 0.22 * r; g.lineCap = 'round'; g.beginPath(); g.moveTo(0.05 * r, 0.3 * r); g.bezierCurveTo(0.4 * r, 0.9 * r, 1.4 * r, 0.8 * r, 2.2 * r, 1.4 * r); g.stroke();
    g.fillStyle = `rgba(220,240,255,${0.82 + 0.1 * br})`; g.beginPath(); g.moveTo(0, -0.38 * r); g.quadraticCurveTo(0.42 * r, -0.05 * r, 0.32 * r, 0.3 * r); g.lineTo(-0.32 * r, 0.3 * r); g.quadraticCurveTo(-0.42 * r, -0.05 * r, 0, -0.38 * r); g.fill();
    g.lineWidth = 0.06 * r; g.strokeStyle = INK; g.stroke(); g.restore(); };
  // ---- word times (cloud take, exact) ----
  const tStop = w(1, 'stopped'), tAlmost = w(1, 'almost') - 0.05, tHere = w(1, "Here's") - 0.05, tLazy = w(2, 'lazy') - 0.05, tL3 = w(3, 'cavity') - 0.21, tEats = w(3, 'eats'), tRoot = w(3, 'root') - 0.05;
  const tL4 = w(4, 'throbs') - 0.22, tChews = w(4, 'chews') - 0.05, tL5 = w(5, 'Then') - 0.05, tAnd5 = w(5, 'and') - 0.05, tSwells = w(5, 'swells'), tL6 = w(6, 'infection') - 0.2, tDown6 = w(6, 'down') - 0.05;
  const tL7 = w(7, 'tongue') - 0.25, tAnd7 = w(7, 'and') - 0.05, tL8 = w(8, 'In') - 0.05, tKeep = w(8, 'keep') - 0.05, tDrain = w(8, 'drain') - 0.05, tGag = w(9, 'That') - 0.05, tFor9 = w(9, 'for') - 0.05;
  // ---------- V1 FRAME 0: at the mirror he drops his toothbrush into the cup for good, grins (bath_m) ----------
  const BM = 'bath_m', cupP = pt(BM, 'cup'), T1 = -0.3;
  const p1 = standOn(X, BM, 'mir', 'hero', 'brush243', {}, 1), cupR = [(cupP[0] - p1.x) / (p1.sc * p1.f), (cupP[1] - p1.y) / p1.sc], O1 = { drop: tStop - T1 + 0.05, cup: cupR }, z1 = X.headZ(p1, 430);
  const sB = (p1.rh || p1.r) / 9, relT = O1.drop + 0.5 + T1;
  const brush1 = (g, tl, v, t) => { if (t < relT) { const c = X.jointAt(p1, 'brush243', t - T1, O1, 'CF'); brushAt(g, c[0], c[1] - 1.5 * sB, -PI / 2 + 0.12, sB); } else brushAt(g, cupP[0] - 0.6 * sB, cupP[1] - 6 * sB, -PI / 2 + 0.25, sB); };
  X.shot(BM, 0, tAlmost, { label: '1 he drops his toothbrush in the cup for good, grins', cam: X.KC(0, [[0, p1.hx + 0.5 * p1.r, p1.hy + 110 / z1, z1 * 0.95], [tAlmost, p1.hx + 0.6 * p1.r, p1.hy + 100 / z1, z1 * 1.04]]),
    people: [X.who('me', p1, [[T1, 'brush243', O1]])], fore: [layer(BM, 'vanity'), brush1] });
  X.key(0, tAlmost, 'brush', (t) => { const c = t < relT ? X.jointAt(p1, 'brush243', t - T1, O1, 'CF') : [cupP[0], cupP[1] - 3 * sB]; return [c[0] - 2 * sB, c[1] - 9 * sB, c[0] + 2 * sB, c[1] + 3 * sB]; });
  // ---------- V2 almost died: flash-forward to the ER bed, mask on, the alarm flashing (er2_a) ----------
  const EA = 'er2_a', pE = X.place(EA, 'head', 'hero', 'erToss243', {}, 0.25, 1), zE = X.headZ(pE, 400);
  X.whip(tAlmost, { dx: 150 });
  X.shot(EA, tAlmost, tHere, { label: '2 almost died (ER flash-forward, alarm)', so: { alarm: 1 }, cam: X.KC(tAlmost, [[tAlmost, pE.hx - 0.5 * pE.r, pE.hy + 1.1 * pE.r, zE * 0.93], [tHere, pE.hx - 0.4 * pE.r, pE.hy + 1.0 * pE.r, zE * 1.06]]),
    people: [{ ...X.who('me', pE, [[tAlmost - 2, 'erToss243', {}]], { clipBelow: pE.hy + pE.r * 0.95 }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  X.tops(tAlmost, tHere, [maskOn(pE, 'erToss243', {}, tAlmost - 2)]);
  // ---------- V3 ORBIT: all summer, lazy on the couch gaming (living_orb) ----------
  const LO = 'living_orb', OR = X.orbit(LO, tHere, tLazy, { yaw0: 0.15 }), q3 = seated(LO, 'couchHip2', 'hero', 'game243'), p3 = q3.p, z3 = X.headZ(p3, 400);
  X.whip(tHere, { dx: -150 });
  X.shot(LO, tHere, tLazy, { label: '3 all summer, lazy on the couch (orbit)', so: OR.so, cam: X.KC(tHere, [[tHere, p3.hx + 0.3 * p3.r, p3.hy + 1.6 * p3.r, z3 * 0.96], [tLazy, p3.hx + 0.4 * p3.r, p3.hy + 1.7 * p3.r, z3 * 1.02]]),
    people: [{ ...X.who('me', p3, [[tHere - 2, 'game243', q3.o]], { clipBelow: p3.hy + 3.2 * p3.r }), yawAt: OR.yawAt }] });
  // ---------- V4 [board] too lazy to brush: the dry brush, a cobweb, the calendar flips ----------
  X.whip(tLazy, { zoom: 0.16 });
  X.board(BX.brushBoard, tLazy, tL3, { label: '4 board: the dry toothbrush all summer', bg: '#1FA0B8', cam: X.KC(tLazy, [[tLazy, 540, 960, 1.0], [tL3, 540, 940, 1.06]], false) });
  // ---------- V5 a cavity eats: the cookout, he bites his burger (yard_a) ----------
  const YA = 'yard_a', E5 = { prop: 'sandwich', bites: 1 }, q5 = seated(YA, 'tblHip', 'hero', 'eat', E5), p5 = q5.p, z5 = X.headZ(p5, 420), T5 = tEats - 0.9;
  X.whip(tL3, { dx: 150 });
  X.shot(YA, tL3, tRoot, { label: '5 a cavity eats: he bites his burger', cam: X.KC(tL3, [[tL3, p5.hx, p5.hy + 80 / z5, z5 * 0.96], [tRoot, p5.hx, p5.hy + 70 / z5, z5 * 1.04]]),
    people: [X.who('me', p5, [[T5, 'eat', E5]])], fore: [layer(YA, 'patio')] });
  // ---------- V6 [board] down to the root ----------
  X.whip(tRoot, { zoom: 0.16 });
  X.board(BX.cavityBoard, tRoot, tL4, { label: '6 board: the hole reaches the root', bg: '#E8506E', tl0: tRoot - 0.2, cam: X.KC(tRoot, [[tRoot, 540, 980, 1.0], [tL4, 540, 1040, 1.07]], false) });
  // ---------- V7 it throbs: at the griddle, a hand to his jaw (yard_b) ----------
  const YB = 'yard_b', p7 = standOn(X, YB, 'cook', 'hero', 'jaw243', { at: 0.15 }, 1), z7 = X.headZ(p7, 420);
  X.whip(tL4, { dx: -150 });
  X.shot(YB, tL4, tChews, { label: '7 it throbs (hand to the jaw at the griddle)', cam: X.KC(tL4, [[tL4, p7.hx, p7.hy + 140 / z7, z7 * 0.96], [tChews, p7.hx, p7.hy + 135 / z7, z7 * 1.03]]),
    people: [X.who('me', p7, [[tL4, 'jaw243', { at: 0.15 }]], { clipBelow: p7.hy + 4 * p7.r })], fore: [layer(YB, 'grill'), throb(p7, 'jaw243', { at: 0.15 }, tL4)] });
  // ---------- V8 he chews on the other side (yard_a; the throb stays on the first side) ----------
  const E8 = { prop: 'sandwich', bites: 1 }, T8 = tChews - 0.75;
  X.whip(tChews, { dx: 150 });
  X.shot(YA, tChews, tL5, { label: '8 he chews on the other side', cam: X.KC(tChews, [[tChews, p5.hx - 0.2 * p5.r, p5.hy + 60 / z5, z5 * 1.0], [tL5, p5.hx - 0.2 * p5.r, p5.hy + 55 / z5, z5 * 1.07]]),
    people: [X.who('me', p5, [[T8, 'eat', E8]])], fore: [layer(YA, 'patio'), throb(p5, 'eat', E8, T8, -1)] });
  // ---------- V9 the root gets infected: on his bed edge, holding his jaw, sweating (bed_teen_a) ----------
  const BA = 'bed_teen_a', q9 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'jaw243', { at: 0 }), p9 = q9.p, z9 = X.headZ(p9, 400);
  X.whip(tL5, { dx: -150 });
  X.shot(BA, tL5, tAnd5, { label: '9 the root gets infected (bed edge, holding his jaw)', cam: X.KC(tL5, [[tL5, p9.hx, p9.hy + 1.3 * p9.r, z9 * 0.96], [tAnd5, p9.hx, p9.hy + 1.25 * p9.r, z9 * 1.04]]),
    people: [X.who('me', p9, [[tL5 - 0.5, 'jaw243', q9.o]])], fore: [layer(BA, 'mid'), throb(p9, 'jaw243', q9.o, tL5 - 0.5)] });
  // ---------- V10 his jaw swells up: the mirror (bath_m) ----------
  const O10 = { at: tSwells - tAnd5 + 0.15 }, p10 = standOn(X, BM, 'mir', 'hero', 'mirror243', O10, 1), z10 = X.headZ(p10, 440);
  X.whip(tAnd5, { dx: 150 });
  X.shot(BM, tAnd5, tL6, { label: '10 his jaw swells up (mirror)', cam: X.KC(tAnd5, [[tAnd5, p10.hx + 0.2 * p10.r, p10.hy + 100 / z10, z10 * 0.97], [tSwells + 0.3, p10.hx + 0.3 * p10.r, p10.hy + 90 / z10, z10 * 1.05], [tL6, p10.hx + 0.3 * p10.r, p10.hy + 90 / z10, z10 * 1.07]]),
    people: [X.who('me', p10, [[tAnd5, 'mirror243', O10]])], fore: [layer(BM, 'vanity')] });
  X.tops(tAnd5, tL6, [puff(p10, 'mirror243', O10, tAnd5, tSwells - 0.05)]);
  // ---------- V11 [board] the infection spreads under his tongue and down his neck ----------
  X.whip(tL6, { zoom: 0.16 });
  X.board(BX.neckBoard, tL6, tDown6, { label: '11 board: the swelling spreads under the tongue + down the neck', bg: '#F2A62A', o: { mode: 'spread' }, cam: X.KC(tL6, [[tL6, 540, 960, 1.0], [tDown6, 540, 1060, 1.08]], false) });
  // ---------- V12 down into his neck: night, a hand on his swollen neck (bed_teen_a_dark) ----------
  const BAD = 'bed_teen_a_dark', q12 = seated(BAD, X.proj(BAD, [-0.3, 0.54, -1.08]), 'hero', 'neck243', {}), p12 = q12.p, z12 = X.headZ(p12, 400);
  X.whip(tDown6, { dx: -150 });
  X.shot(BAD, tDown6, tL7, { label: '12 down into his neck (night, hand on his neck)', cam: X.KC(tDown6, [[tDown6, p12.hx, min(p12.hy + 1.4 * p12.r, 2250 - 960 / (z12 * 0.97)), z12 * 0.97], [tL7, p12.hx, min(p12.hy + 1.35 * p12.r, 2250 - 960 / (z12 * 1.04)), z12 * 1.04]]),
    people: [X.who('me', p12, [[tDown6 - 0.5, 'neck243', q12.o]])], fore: [layer(BAD, 'mid'), neckGlow(p12, 'neck243', q12.o, tDown6 - 0.5)] });
  // ---------- V13 his tongue gets pushed up: at the mirror at night, mouth wide, the jaw still swollen (bath_m_night) ----------
  const BN = 'bath_m_night', G13 = { lean: 0.04 }, p13 = standOn(X, BN, 'mir', 'hero', 'standGasp243', G13, 1), z13 = X.headZ(p13, 440);
  X.whip(tL7, { dx: 150 });
  X.shot(BN, tL7, tAnd7, { label: '13 his tongue gets pushed up (mirror at night, mouth wide)', cam: X.KC(tL7, [[tL7, p13.hx + 0.2 * p13.r, p13.hy + 100 / z13, z13 * 0.97], [tAnd7, p13.hx + 0.2 * p13.r, p13.hy + 95 / z13, z13 * 1.05]]),
    people: [X.who('me', p13, [[tL7 - 0.6, 'standGasp243', G13]])], fore: [layer(BN, 'vanity'), neckGlow(p13, 'standGasp243', G13, tL7 - 0.6)] });
  X.tops(tL7, tAnd7, [puff(p13, 'standGasp243', G13, tL7 - 0.6, tL7 - 2)]);
  // ---------- V14 he can barely breathe: stumbling behind the couch, hand at his neck (living_b) ----------
  const LB = 'living_b', G14 = { lean: 0.06, tx: 1.05 }, p14 = standOn(X, LB, 'behind', 'hero', 'standGasp243', G14, 1), z14 = X.headZ(p14, 400), hip14 = X.jointAt(p14, 'standGasp243', 0, G14, 'H')[1] + 0.3 * p14.r;
  X.whip(tAnd7, { dx: -150 });
  X.shot(LB, tAnd7, tL8, { label: '14 he can barely breathe (behind the couch, hand at his neck)', cam: X.KC(tAnd7, [[tAnd7, p14.hx + 0.3 * p14.r, p14.hy + 1.3 * p14.r, z14 * 0.96], [tL8, p14.hx + 0.3 * p14.r, p14.hy + 1.25 * p14.r, z14 * 1.04]]),
    people: [X.who('me', p14, [[tAnd7 - 0.4, 'standGasp243', G14]], { clipBelow: hip14 })], fore: [layer(LB, 'couch'), neckGlow(p14, 'standGasp243', G14, tAnd7 - 0.4)] });
  // ---------- V15 in the ER, doctors: the doctor at his bed with the chart, mask on (er2_b) ----------
  const EB = 'er2_b', pD = X.place(EB, 'doc', 'doc243', 'docBoard', { at: 0.3 }, 0.25, 1), zD = X.headZ(pD, 400);
  X.whip(tL8, { dx: 150 });
  X.shot(EB, tL8, tKeep, { label: '15 in the ER, the doctor checks his chart', so: { calm: 1 }, cam: X.KC(tL8, [[tL8, pD.hx + 0.4 * pD.r, pD.hy + 1.4 * pD.r, zD * 0.97], [tKeep, pD.hx + 0.4 * pD.r, pD.hy + 1.35 * pD.r, zD * 1.04]]),
    people: [X.who('doc', pD, [[tL8 - 0.3, 'docBoard', { at: 0.3 }]])], fore: [layer(EB, 'mid')] });
  // ---------- V16 keep his airway open: the mask, the monitor steady (er2_a) ----------
  X.whip(tKeep, { dx: -150 });
  X.shot(EA, tKeep, tDrain, { label: '16 they keep his airway open (mask, monitor steady)', so: { calm: 1 }, cam: X.KC(tKeep, [[tKeep, pE.hx - 0.7 * pE.r, pE.hy + 0.9 * pE.r, zE * 1.0], [tDrain, pE.hx - 0.6 * pE.r, pE.hy + 0.85 * pE.r, zE * 1.06]]),
    people: [{ ...X.who('me', pE, [[tKeep - 2, 'erToss243', { calm: 1, ex: 'asleep' }]], { clipBelow: pE.hy + pE.r * 0.95 }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  X.tops(tKeep, tDrain, [maskOn(pE, 'erToss243', { calm: 1, ex: 'asleep' }, tKeep - 2)]);
  // ---------- V17 [board] they drain the infection ----------
  X.whip(tDrain, { zoom: 0.16 });
  X.board(BX.neckBoard, tDrain, tGag, { label: '17 board: the tube drains the swelling', bg: '#4AA8F0', o: { mode: 'drain' }, cam: X.KC(tDrain, [[tDrain, 540, 1000, 1.0], [tGag, 540, 1060, 1.06]], false) });
  // ---------- V18 THE GAG (hard cut, music stops): that night his little brother scrubs his teeth, foam everywhere (bath_m_night) ----------
  const pK = standOn(X, BN, 'mir', 'bro243', 'scrub243', {}, 1), zK = X.headZ(pK, 400), sK = (pK.rh || pK.r) / 9;
  const brushK = (g, tl, v, t) => { const c = X.jointAt(pK, 'scrub243', t - tGag, {}, 'CF'), h = X.jointAt(pK, 'scrub243', t - tGag, {}, 'Hd'), r = pK.rh || pK.r;
    brushAt(g, c[0], c[1], pK.f > 0 ? PI + 0.08 : 0.08, sK);
    for (let i = 0; i < 9; i++) { const a = i * 0.9 + t * 3, rr = (0.07 + 0.05 * ((i * 7) % 3)) * r; g.fillStyle = i % 3 ? '#FFFFFF' : '#DDF4FF'; g.beginPath(); g.arc(h[0] + pK.f * 0.15 * r + 0.32 * r * cos(a), h[1] + 0.62 * r + 0.12 * r * sin(a * 1.3), rr, 0, 7); g.fill(); } };
  X.shot(BN, tGag, tFor9, { label: '18 gag: that night his little brother scrubs his teeth', cam: X.KC(tGag, [[tGag, pK.hx + 0.4 * pK.r, pK.hy + 0.9 * pK.r, zK * 0.97], [tFor9, pK.hx + 0.4 * pK.r, pK.hy + 0.85 * pK.r, zK * 1.05]]),
    people: [X.who('kid', pK, [[tGag, 'scrub243', {}]])], fore: [layer(BN, 'vanity')] });
  X.tops(tGag, tFor9, [brushK]);
  X.key(tGag, tFor9, 'brush', (t) => { const c = X.jointAt(pK, 'scrub243', t - tGag, {}, 'CF'); return [c[0] - 8 * sK, c[1] - 2 * sK, c[0] + 8 * sK, c[1] + 2 * sK]; });
  // ---------- V19 [board] for ten minutes: the stopwatch hits 10:00, the foam piles up ----------
  X.board(BX.timerBoard, tFor9, END, { label: '19 board: ten minutes on the stopwatch', bg: '#3A3AA8', diagram: false, cam: X.KC(tFor9, [[tFor9, 540, 1000, 1.0], [END, 540, 1060, 1.07]], false) });
  // ---------- plates: the ER monitor, seats ----------
  regPlate(EA, (g, tl, v, so, t) => { const M = pt(EA, 'monitor'); if (so.alarm) glow(g, M[0], M[1], 320, 'rgba(255,40,40,0.9)', 0.35 + 0.35 * (sin(t * 12) > 0 ? 1 : 0)); else glow(g, M[0], M[1], 300, 'rgba(80,255,140,0.8)', 0.35 + 0.1 * sin(t * 3)); });
  regPlate(EB, (g, tl, v, so, t) => { const M = pt(EB, 'monitor'); glow(g, M[0], M[1], 280, 'rgba(80,255,140,0.8)', 0.35 + 0.1 * sin(t * 3)); });
  for (const a of [LO, YA, BA, BAD]) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  for (const a of [BM, YB, BN, LB]) regPlate(a);
  // ---------- captions + sound ----------
  X.caps({ em: ['brushing', 'died.', 'summer,', 'lazy', 'cavity', 'root', 'throbs,', 'other', 'infected,', 'swells', 'tongue', 'neck.', 'breathe.', 'er,', 'airway', 'drain', 'little', 'brother', 'ten', 'minutes'], yAt: () => 1400 });
  X.sf(relT - 0.05, 'thump', -16); X.sf(tAlmost - 0.1, 'whoosh', -12); X.sf(tAlmost + 0.1, 'heartbeat', -12);
  X.sf(tEats + 0.1, 'thump', -16); X.sf(tRoot - 0.1, 'whoosh', -12); X.sf(tL4 + 0.2, 'heartbeat', -13); X.sf(tSwells, 'zap', -16);
  X.sf(tL6 - 0.1, 'whoosh', -12); X.sf(tL7 + 0.2, 'heartbeat', -12); X.sf(tAnd7 + 0.3, 'heartbeat', -12);
  X.sf(tGag, 'lowhit', -8); X.sf(tFor9 + 0.95, 'zap', -12);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, tAlmost, 'room']] });
}
