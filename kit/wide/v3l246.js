// kit/wide/v3l246.js (W2p 12-18): s246 "What If You Shared a Drink". From spec-skeleton.js (U1) + the v3l225 (sip) / v3l239 + v3l242 (propped ER) / v3l216 (class_orb) / v3l237 patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s246-SHOTLIST.md. Real look: hero guyB (teal tee: the red jacket would swallow the red cup), friend guyE,
// little brother kidA (blonde like him, orange hoodie), surgeon docB. Bed rule (boss 12-18): in every ER shot he is PROPPED UP (shoulders + both arms above the blanket).
// Hands come from the shoulder; nothing crosses the face. Props: the red cup, the milkshake = rig-held (addProp) + X.key.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, fitText, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN, HAIRC } from '../lib/real.js';
import { reach, shoulderOf, holdAt, mouthOf, useAt } from './people.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards246.js';
const ANG = ['yard_b_dusk', 'er2_a', 'yard_a_dusk', 'yard_c_dusk', 'class_b', 'class_orb', 'bath_m', 'living_b', 'living_a', 'living_orb', 'er2_b', 'er2_w', 'er2_c'];
const X = await S0('s246-shared-drink', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyB, kind: 'tee', top: '#1FA7B8', pants: '#2A2E5A' };   // never change skin for a gag
CAST.fr = { ...REAL_CAST.guyE };
CAST.kid = { ...REAL_CAST.kidA, skin: SKIN.s1, hairCol: HAIRC.blonde, brow: '#A9844A', kind: 'hoodie', top: '#F2852A', pants: '#2F4C82' };
CAST.surg = { ...REAL_CAST.docB };
addProp('cup246', 4.6, 'h', { rot: -PI / 2, use: [-2.8, -7.2], band: 7.2, draw: B.cupDraw });
addProp('shake246', 6.5, 'h', { rot: 0, use: [0, 0], band: 3, draw: B.shakeDraw });
// ---- acts ----
const ribT = (P, d = 0) => { const S = shoulderOf(P), l = P.lean; return [P.rx + (0.62 + d) * (S[0] - P.rx) + 15 * cos(l), P.ry + (0.62 + d) * (S[1] - P.ry) + 15 * sin(l)]; };
// the sip (from v3l225 sipA): the cup comes up to the mouth from the chest; tip = how far it tips; shut = eyes shut (a big gulp)
const sipA = (t, o) => { const P = ACTIONS.calmWatch(t, { seated: o.seated }), lift = ss((t - (o.up ?? -1)) / 0.35), tp = lift * ((o.tip ?? 0.3) + 0.12 * sin(t * 6.5)); P.head -= 0.12 * tp + (o.shut ? 0.08 * sin(t * 6.5) : 0); P.lean += (o.shut ? 0.05 : 0.02) * sin(t * 3.2);
  const S = shoulderOf(P), M0 = mouthOf(P), M = [lerp(S[0] + 30, M0[0] + 2, lift), lerp(S[1] + (o.ry ?? 52), M0[1] + 6, lift)];
  useAt(P, 'F', 'cup246', M, lerp(0.15, 0.8, lift) + 0.5 * tp, lift > 0.97); reach(P, 'B', [S[0] + 14, S[1] + 56], 0.2);
  P.ex = o.shut && lift > 0.7 ? 'asleep' : 'happy'; P.mouth = lift > 0.8 ? 0.3 : 0.15; return P; };
ACTIONS.gulp246 = (t, o = {}) => sipA(t, { up: -1, tip: 0.55, shut: 1 });
ACTIONS.sip246 = (t, o = {}) => sipA(t, { up: o.up ?? 0.3, tip: 0.5, shut: 1, seated: 1, ry: 30 });
// the friend: grinning, a little laugh bob; o.palm = the front palm comes out "go ahead" at chest height; o.c = cough times (head forward, hand to his chest)
ACTIONS.fr246 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), pm = o.palm == null ? 0 : ss((t - o.palm) / 0.3); let k = 0; for (const c of o.c || []) { const q = t - c; if (q > 0 && q < 0.45) k = max(k, sin(q / 0.45 * PI)); }
  P.head += 0.05 * sin(t * 7) * (1 - k) + 0.2 * k; P.lean += 0.02 * sin(t * 3.5) + 0.12 * k; P.ex = k > 0.3 ? 'tired' : 'grin'; P.mouth = k > 0.3 ? 0.45 : 0.3 + 0.1 * sin(t * 9);
  if (k > 0 || (o.c && !o.palm)) { reach(P, 'F', [S[0] + 26, S[1] + 30], 1.1); P.hF = 'fist'; } else reach(P, 'F', [lerp(S[0] + 24, S[0] + 50, pm), lerp(S[1] + 62, S[1] + 34, pm)], lerp(0.2, 1.4, pm));
  if (pm > 0.5) P.hF = 'palm'; reach(P, 'B', [S[0] + 14, S[1] + 62], 0.2); return P; };
// yawn246: at his desk, a huge yawn (mouth wide, head back, eyes shut); the hands stay on the desk
ACTIONS.yawn246 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), y = ss((t - 0.15) / 0.5) * (1 - 0.5 * ss((t - 1.3) / 0.3));
  P.head -= 0.18 * y - 0.03 * sin(t * 2); P.lean -= 0.05 * y; P.mouth = 0.15 + 0.8 * y; P.ex = y > 0.4 ? 'asleep' : 'tired';
  reach(P, 'F', [S[0] + 40, S[1] + 56], 0.3); reach(P, 'B', [S[0] + 30, S[1] + 58], 0.3); return P; };
// doze246: slumped at his desk, eyes shut, the head sinks ... jerks up a little ... sinks (bored216), the hands rest on the desk
ACTIONS.doze246 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), c = ((t + 0.3) * 0.8) % 1, nod = c < 0.8 ? ss(c / 0.8) : 1 - ss((c - 0.8) / 0.2), S = shoulderOf(P);
  P.head += 0.14 + 0.2 * nod; P.lean += 0.08 + 0.06 * nod; P.ex = 'asleep'; P.mouth = 0.1 + 0.1 * nod;
  reach(P, 'F', [S[0] + 40, S[1] + 60], 0.3); reach(P, 'B', [S[0] + 30, S[1] + 62], 0.3); return P; };
// side246: standing, the near hand on his left side (high on the ribs), a wince pulse, he looks down at it
ACTIONS.side246 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), w = max(0, sin(t * 4.5)), h = ss((t - 0.05) / 0.3);
  P.lean += 0.06 + 0.04 * w; P.head += 0.12 + 0.05 * w; reach(P, 'F', [lerp(S[0] + 24, ribT(P)[0], h), lerp(S[1] + 62, ribT(P)[1], h)], 1.1); P.hF = 'palm';
  reach(P, 'B', [S[0] + 14, S[1] + 62], 0.2); P.ex = w > 0.6 ? 'pain' : 'worried'; P.mouth = 0.15 + 0.2 * w; return P; };
// ready246: the kid standing on the armchair seat, knees bouncing, arms out wide, a big grin (about to jump)
ACTIONS.ready246 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), b = abs(sin(t * 7));
  P.lean += 0.12 + 0.06 * b; P.head -= 0.05; reach(P, 'F', [S[0] + 46, S[1] + 18 - 6 * b], 1.3); reach(P, 'B', [S[0] + 34, S[1] + 22 - 6 * b], 1.3); P.hF = P.hB = 'open';
  P.ex = 'grin'; P.mouth = 0.4; return P; };
// land246: the kid sits where he landed (on the couch, against his side): a squash bounce at t 0, then he laughs, arms out
ACTIONS.land246 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), bo = 0.08 * Math.exp(-t * 7) * cos(t * 22);
  P.rot = (o.rot ?? 0.95) + bo; P.lean += 0.04 * sin(t * 9); P.head += 0.05 * sin(t * 9); reach(P, 'F', [S[0] + 44, S[1] + 26], 1.2); reach(P, 'B', [S[0] + 36, S[1] + 30], 1.2); P.hF = P.hB = 'open';
  P.ex = 'grin'; P.mouth = 0.5 + 0.2 * sin(t * 12); return P; };
// slam246 {at}: on the couch; at the hit he jolts (folds, shakes), both hands go to his left side, pain
ACTIONS.slam246 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), at = o.at ?? 0.05, j = max(0, sin(cl((t - at) / 0.3) * PI)), f = ss((t - at) / 0.25), S = shoulderOf(P);
  P.lean += 0.08 + 0.12 * f + 0.1 * j + 0.02 * sin(t * 5); P.head += 0.05 + 0.1 * f - 0.08 * j; reach(P, 'F', [lerp(S[0] + 24, ribT(P, 0.1)[0], f), lerp(S[1] + 62, ribT(P, 0.1)[1], f)], 1.1); reach(P, 'B', [S[0] + 16, S[1] + 56], 1.1); P.hF = P.hB = 'palm';
  P.ex = t < at ? 'calm' : t < at + 0.4 ? 'shocked' : 'pain'; P.mouth = t < at ? 0.1 : 0.6; return P; };
// pale246: seated, slumping, both hands pressed on his left side, sweating, eyes heavy
ACTIONS.pale246 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), s = ss(t / 1.5), w = max(0, sin(t * 4));
  P.lean += 0.1 + 0.1 * s + 0.03 * w; P.head += 0.08 + 0.1 * s; reach(P, 'F', ribT(P, 0.1), 1.1); reach(P, 'B', [S[0] + 18, S[1] + 56], 1.1); P.hF = P.hB = 'palm';
  P.ex = w > 0.5 ? 'pain' : 'tired'; P.mouth = 0.25 + 0.15 * w; return P; };
// bedUp246 {ex, shake}: PROPPED UP in the hospital bed, shoulders + both arms above the blanket, the hands rest on his belly (from bedUp242)
ACTIONS.bedUp246 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), br = sin(t * 2.2);
  P.lean += -0.06 + 0.02 * br; P.head += 0.05 + 0.03 * sin(t * 1.7); reach(P, 'F', [S[0] + 26, S[1] + 64 + 2 * br], 1.0); reach(P, 'B', [S[0] + 18, S[1] + 66 + 2 * br], 1.0); P.hF = P.hB = 'palm';
  P.ex = o.ex || 'tired'; P.mouth = o.mouth ?? 0.05; if (o.smile && t > o.smile) { P.ex = 'happy'; P.mouth = 0.2; } if (o.shake) { P.lean += 0.03 * sin(t * 26); P.head += 0.03 * sin(t * 23); } return P; };
// bedShake246 {wideAt}: propped up, the milkshake held in both hands on his belly; at wideAt his eyes go wide (no!)
ACTIONS.bedShake246 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), br = sin(t * 2.2), k = ss((t - (o.wideAt ?? 99)) / 0.2);
  P.lean += -0.06 + 0.02 * br - 0.04 * k; P.head += 0.05 - 0.06 * k + 0.02 * sin(t * 1.7); holdAt(P, 'F', 'shake246', [S[0] + 32, S[1] + 30 + 2 * br], 0); P.grips.push({ side: 'F', name: 'shake246' });
  reach(P, 'B', [S[0] + 26, S[1] + 60 + 2 * br], 1.0); P.hB = 'palm'; P.ex = k > 0.4 ? 'shocked' : 'happy'; P.mouth = k > 0.4 ? 0.45 : 0.15; return P; };
// offer246 {at}: the kid at the bedside, the milkshake in his front hand comes forward to the bed, a sheepish grin
ACTIONS.offer246 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.at ?? 0.3)) / 0.45);
  reach(P, 'F', [S[0] + 34 + 16 * k, S[1] + 34 - 4 * k], 1.0); P.hF = 'fist'; reach(P, 'B', [S[0] + 14, S[1] + 62], 0.2);   // the shake is drawn in 2D at this fist (fore)
  P.head += 0.06 * sin(t * 3) + 0.06; P.lean += 0.03 * sin(t * 2.4); P.ex = 'worried'; P.mouth = 0.1; return P; };
// beg246 {pointAt, talkAt}: the kid, close: sheepish "sorry" ... then he points at the shake (the front arm forward, below the faces) and asks, hopeful
ACTIONS.beg246 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), k = ss((t - (o.pointAt ?? 1.0)) / 0.3);
  reach(P, 'F', [lerp(S[0] + 24, S[0] + 60, k), lerp(S[1] + 62, S[1] + 26, k)], lerp(0.2, 1.4, k)); if (k > 0.5) P.hF = 'point'; reach(P, 'B', [S[0] + 14, S[1] + 62], 0.2);
  P.head += (k > 0.5 ? -0.04 : 0.1) + 0.04 * sin(t * 3); P.lean += 0.02 * sin(t * 2.6) + 0.04 * k; P.ex = k > 0.5 ? 'happy' : 'worried';
  P.mouth = t > (o.talkAt ?? 99) && t < (o.talkAt ?? 99) + 0.9 ? 0.15 + 0.3 * max(0, sin((t - o.talkAt) * 14)) : 0.15; return P; };
// rush246 {arrive}: the surgeon hurries in to the bed, then points at the bed (never at a face) (from rush239)
ACTIONS.rush246 = (t, o = {}) => { const T0 = o.arrive ?? 0.3; if (t < T0) { const P = ACTIONS.run(t, {}); P.dx = (t - T0) * 200; P.ex = 'determined'; return P; } const P = ACTIONS.calmWatch(t - T0, {}), S = shoulderOf(P);
  reach(P, 'F', [S[0] + 52, S[1] + 40], 0.9); P.hF = 'palm'; reach(P, 'B', [S[0] + 16, S[1] + 58], 0.3); P.lean += 0.06; P.ex = 'determined'; P.mouth = 0.4 * max(0, sin(t * 10)); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const seat = (ang, q) => (SE[ang] = SE[ang] || []).push(carSeat(X, q));
  const propped = (ang, who, act, o, f = 1, dy = 1.05) => { const p0 = X.place(ang, 'head', who, act, o, 0.25, f), hd = pt(ang, 'head'); return X.place(ang, [hd[0] - 0.4 * p0.r * f, hd[1] - dy * p0.r, ppm(ang, 'head')], who, act, o, 0.25, f); };
  const J = (p, act, o, t0, nm) => (t) => X.jointAt(p, act, t - t0, o, nm);
  const box = (p, act, o, t0, nm, a, b) => (t) => { const h = X.jointAt(p, act, t - t0, o, nm); return [h[0] - a * p.r, h[1] - b * p.r, h[0] + a * p.r, h[1] + b * p.r]; };
  // ---- word times (exact cloud words, no punctuation, no repeated words) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(2, 'At') - 0.05, c3 = w(2, 'his') - 0.05, c4 = w(3, 'His') - 0.05, c5 = w(3, 'and') - 0.05, c6 = w(4, 'A') - 0.05, c7 = w(4, 'sleeps') - 0.2;
  const c8 = w(5, 'Inside') - 0.05, c9 = w(5, 'swell') - 0.05, c10 = w(6, 'Then') - 0.05, c11 = w(6, 'brother') + 0.25, c12 = w(7, 'swollen') - 0.23, c13 = w(7, 'starts') - 0.05;
  const c14 = w(8, 'In') - 0.05, c15 = w(8, 'stop') - 0.05, tGag = w(9, 'little') - 0.25, c17 = w(9, 'to') - 0.05;
  // ---------- V1 FRAME 0 (yard_c_dusk, behind the garden bed): mid-gulp from his friend's red cup, the friend grins beside him ----------
  const YB = 'yard_b_dusk', YC = 'yard_c_dusk', oF1 = {}, pF0 = standOn(X, YC, 'bed', 'fr', 'fr246', oF1, 1), bh = pt(YC, 'bedHead'), pF1 = X.place(YC, [pF0.hx - 1.2 * pF0.r, pF0.hy, ppm(YC, 'bedHead')], 'fr', 'fr246', oF1, 0.25, 1), pH1 = X.place(YC, [pF0.hx + 1.2 * pF0.r, pF0.hy + 0.05 * pF0.r, ppm(YC, 'bedHead')], 'hero', 'gulp246', {}, 0.25, -1);
  const z1 = X.headZ(pH1, 400), cx1 = (pF1.hx + pH1.hx) / 2, cy1 = (pF1.hy + pH1.hy) / 2 + (960 - 860) / z1, T1 = -0.9;
  X.shot(YC, 0, c1, { label: '1 he gulps his friend\'s cup (the party garden)', cam: X.KC(0, [[0, cx1, cy1, z1 * 0.97], [c1, cx1, cy1, z1 * 1.04]]),
    people: [X.who('fr', pF1, [[T1, 'fr246', oF1]]), X.who('me', pH1, [[T1, 'gulp246', {}]])], fore: [layer(YC, 'bed')] });
  X.key(0, c1, 'cup', box(pH1, 'gulp246', {}, T1, 'CF', 0.5, 0.6));
  // ---------- V2 "and almost died. Here's why." flash-forward: propped up in the ER bed, eyes shut, the monitor alarm (er2_a) ----------
  const EA = 'er2_a', o2 = { ex: 'asleep', shake: 1 }, p2 = propped(EA, 'hero', 'bedUp246', o2), z2 = X.headZ(p2, 400); seat(EA, { p: p2, act: 'bedUp246', o: o2 });
  X.whip(c1, { dx: 150 });
  X.shot(EA, c1, c2, { label: '2 almost died (ER flash-forward, alarm)', so: { alarm: 1 }, cam: X.KC(c1, [[c1, p2.hx - 0.3 * p2.r, p2.hy + 1.6 * p2.r, z2 * 0.95], [c2, p2.hx - 0.2 * p2.r, p2.hy + 1.5 * p2.r, z2 * 1.04]]),
    people: [X.who('me', p2, [[c1 - 2, 'bedUp246', o2]], { clipBelow: p2.hy + 3.3 * p2.r })], fore: [layer(EA, 'blanket'), layer(EA, 'rails'), (g, tl, v, t) => B.sweatDrops(g, p2.hx, p2.hy, p2.rh, t, 2)] });
  // ---------- V3 "At a party, he takes a big sip from": at the gingham table (yard_a_dusk), the cup comes up, the big sip ----------
  const YA = 'yard_a_dusk', o3 = { up: w(2, 'sip') - c2 - 0.35 }, q3 = seated(YA, 'tblHip', 'hero', 'sip246', o3), p3 = q3.p, z3 = X.headZ(p3, 420);
  X.whip(c2, { dx: -150 });
  X.shot(YA, c2, c3, { label: '3 at a party, the big sip', cam: X.KC(c2, [[c2, p3.hx + 0.3 * p3.r, p3.hy + 80 / z3, z3 * 0.97], [c3, p3.hx + 0.3 * p3.r, p3.hy + 70 / z3, z3 * 1.04]]),
    people: [X.who('me', p3, [[c2, 'sip246', q3.o]], { clipBelow: pt(YA, 'tableTop')[1] })], fore: [layer(YA, 'patio')] });
  X.key(c2, c3, 'cup', box(p3, 'sip246', q3.o, c2, 'CF', 0.5, 0.6));
  // ---------- V4 "his friend's cup.": the friend behind the garden bed (yard_c_dusk), grinning, palm out: go ahead ----------
  const o4 = { palm: 0.15 }, p4 = standOn(X, YB, 'cook', 'fr', 'fr246', o4, 1), z4 = X.headZ(p4, 460);
  X.whip(c3, { dx: 150 });
  X.shot(YB, c3, c4, { label: "4 his friend's cup (the friend at the griddle: go ahead)", cam: X.KC(c3, [[c3, p4.hx + 0.2 * p4.r, p4.hy - 60 / z4, z4 * 0.97], [c4, p4.hx + 0.2 * p4.r, p4.hy - 60 / (z4 * 1.04), z4 * 1.04]]),
    people: [X.who('fr', p4, [[c3, 'fr246', o4]])], fore: [layer(YB, 'grill')] });
  // ---------- V5 "His friend has mono": the friend alone at the griddle (yard_b_dusk, the other way round), coughing, still grinning ----------
  const o5 = { c: [0.25, 0.75] }, p5 = standOn(X, YC, 'bed', 'fr', 'fr246', o5, -1), z5 = X.headZ(p5, 420);
  X.whip(c4, { dx: -150 });
  X.shot(YC, c4, c5, { label: '5 his friend has mono (coughing, grinning)', cam: X.KC(c4, [[c4, p5.hx - 0.3 * p5.r, p5.hy + (960 - 860) / z5, z5 * 0.97], [c5, p5.hx - 0.3 * p5.r, p5.hy + (960 - 860) / (z5 * 1.04), z5 * 1.04]]),
    people: [X.who('fr', p5, [[c4, 'fr246', o5]])], fore: [layer(YC, 'bed')] });
  // ---------- V6 [board] "and doesn't even know it.": the red cup rim, the mono virus specks crawl in ----------
  X.whip(c5, { zoom: 0.16 });
  X.board(B.cupBoard, c5, c6, { label: '6 board: the virus on the cup', bg: '#3A2A8A', cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 990, 1.07]], false) });
  // ---------- V7 "A month later, he's so tired,": at his desk (class_b), a huge yawn ----------
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  const CB = 'class_b', o7 = { seated: 1 }, p7 = X.place(CB, desk(CB, 'head', 2240), 'hero', 'yawn246', o7, 0.25, 1), z7 = X.headZ(p7, 400); seat(CB, { p: p7, act: 'yawn246', o: o7 });
  X.whip(c6, { dx: 150 });
  X.shot(CB, c6, c7, { label: '7 a month later, so tired (a huge yawn)', cam: X.KC(c6, [[c6, p7.hx + 0.2 * p7.r, p7.hy + 140 / z7, z7 * 0.97], [c7, p7.hx + 0.2 * p7.r, p7.hy + 140 / (z7 * 1.05), z7 * 1.05]]),
    people: [X.who('me', p7, [[c6, 'yawn246', o7]], { clipBelow: 2270 })], fore: [layer(CB, 'mid')] });
  // ---------- V8 "he sleeps through every class.": class_orb held at -8 deg (49 deg from class_b), slumped asleep at his desk, Zzz ----------
  const LO8 = 'class_orb', OR8 = X.orbit(LO8, c7, c8, { yaw0: 0, u: () => 0 }), o8 = { seated: 1 }, p8 = X.place(LO8, desk(LO8), 'hero', 'doze246', o8, 0.25, 1), z8 = X.headZ(p8, 400); seat(LO8, { p: p8, act: 'doze246', o: o8 });
  X.whip(c7, { dx: -150 });
  X.shot(LO8, c7, c8, { label: '8 he sleeps through every class', so: OR8.so, cam: X.KC(c7, [[c7, p8.hx - 0.2 * p8.r, p8.hy + 1.7 * p8.r, z8 * 0.98], [c8, p8.hx - 0.2 * p8.r, p8.hy + 1.6 * p8.r, z8 * 1.06]]),
    people: [{ ...X.who('me', p8, [[c7, 'doze246', o8]], { clipBelow: 2004 }), yawAt: OR8.yawAt }], fore: [(g, tl, v, t) => B.zzz(g, p8.hx + 1.2 * p8.r, p8.hy - 0.6 * p8.r, p8.r / 70, t)] });
  // ---------- V9 [board] "Inside his belly, the virus makes his spleen": under his left ribs, the spleen swells ----------
  X.whip(c8, { zoom: 0.16 });
  X.board(B.spleenBoard, c8, c9, { label: '9 board: the spleen swells', bg: '#CC4E70', o: { mode: 'swell', spleenAt: w(5, 'virus') - c8 }, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 990, 1.07]], false) });
  // ---------- V10 "swell up big.": at the bathroom mirror (bath_m), the hand on his left side, a red swelling grows there ----------
  const BM = 'bath_m', o10 = {}, p10 = standOn(X, BM, 'mir', 'hero', 'side246', o10, 1), z10 = X.headZ(p10, 440);
  X.whip(c9, { dx: 150 });
  X.shot(BM, c9, c10, { label: '10 it swells up big (his left side)', cam: X.KC(c9, [[c9, p10.hx, p10.hy + (960 - 860) / z10, z10 * 0.97], [c10, p10.hx, p10.hy + (960 - 860) / (z10 * 1.05), z10 * 1.05]]),
    people: [X.who('me', p10, [[c9, 'side246', o10]])], fore: [layer(BM, 'vanity'), (g, tl, v, t) => { const h = X.jointAt(p10, 'side246', t - c9, o10, 'CF'); B.swellGlow(g, h[0], h[1], 0.45 * p10.r, t, ss((t - c9) / 1.0)); }] });
  // ---------- V11 "Then his little brother": the kid standing on the armchair seat (living_c), crouched, arms out, about to jump ----------
  const LB = 'living_b', oK = {}, pK = standOn(X, LB, 'behind', 'kid', 'ready246', oK, -1, 0.22), zK = X.headZ(pK, 360);
  X.whip(c10, { dx: -150 });
  X.shot(LB, c10, c11, { label: '11 then his little brother (behind the couch, about to jump)', cam: X.KC(c10, [[c10, pK.hx - 0.2 * pK.r, pK.hy + 1.6 * pK.r, zK * 0.97], [c11, pK.hx - 0.2 * pK.r, pK.hy + 1.5 * pK.r, zK * 1.04]]),
    people: [X.who('kid', pK, [[c10, 'ready246', oK]], { clipBelow: pK.hy + 2.8 * pK.r })], fore: [layer(LB, 'couch')] });
  // ---------- V12 "body-slams him on the couch.": living_a, the kid has just landed against his left side (contact from the first frame): bounce, shake, pain ----------
  const LA = 'living_a', o12 = { at: 0.05 }, q12 = seated(LA, 'couchHip', 'hero', 'slam246', o12), p12 = q12.p, ch = pt(LA, 'couchHip');
  const oL = { rot: 0.95 }, kGuess = X.place(LA, [ch[0] + 2.4 * p12.r, ch[1] - 1.0 * p12.r, ppm(LA, 'couchHip')], 'kid', 'land246', oL, 0.21, -1, { by: 'hip' });
  const kW = X.jointAt(kGuess, 'land246', 0.5, oL, 'H'), kH = X.jointAt(kGuess, 'land246', 0.5, oL, 'Hd'), ka = oL.rot * kGuess.f, kv = [kH[0] - kW[0], kH[1] - kW[1]], kr = [kv[0] * cos(ka) - kv[1] * sin(ka), kv[0] * sin(ka) + kv[1] * cos(ka)];
  const kT = [p12.hx + 1.25 * p12.r, p12.hy + 1.5 * p12.r], kHip = [kT[0] - kr[0], kT[1] - kr[1]];
  const p12k = X.place(LA, [kHip[0], kHip[1], ppm(LA, 'couchHip')], 'kid', 'land246', oL, 0.21, -1, { by: 'hip' }); const uh = X.jointAt(p12k, 'land246', 0.5, oL, 'Hd'), xL = p12.hx - 1.4 * p12.r, xR = max(p12.hx + 2.4 * p12.r, uh[0] + 1.4 * p12k.r), z12 = min(X.headZ(p12, 380), 1000 / (xR - xL)), cx12 = (xL + xR) / 2;   // the engine FACE-CUT reads the kid's UNROTATED head: keep it in frame too
  X.whip(c11, { dx: 150 });
  X.shot(LA, c11, c12, { label: '12 body-slams him on the couch', cam: X.KC(c11, [[c11, cx12, p12.hy + 1.9 * p12.r, z12 * 0.97], [c12, cx12, p12.hy + 1.85 * p12.r, z12 * 1.04]]),
    people: [X.who('me', p12, [[c11, 'slam246', o12]]), X.who('kid', p12k, [[c11, 'land246', oL]], { z: 99999 })], fore: [layer(LA, 'table')] });
  X.shake(c11 + 0.05, 14, 0.3);
  // ---------- V13 [board] "His swollen spleen tears,": the spleen splits, red spreads ----------
  X.whip(c12, { zoom: 0.16 });
  X.board(B.spleenBoard, c12, c13, { label: '13 board: the spleen tears', bg: '#6A1A40', o: { mode: 'tear', tearAt: w(7, 'tears') - c12 }, cam: X.KC(c12, [[c12, 540, 960, 1.0], [c13, 540, 930, 1.08]], false) });
  // ---------- V14 ORBIT "and he starts bleeding inside.": the couch (living_orb), pale and sweating, both hands on his side; the camera travels around him ----------
  const LO = 'living_orb', OR = X.orbit(LO, c13, c14, { yaw0: 0.15 }), q14 = seated(LO, 'couchHip2', 'hero', 'pale246', {}), p14 = q14.p, z14 = X.headZ(p14, 400);
  X.whip(c13, { dx: -150 });
  X.shot(LO, c13, c14, { label: '14 orbit: he starts bleeding inside (pale, sweating)', so: OR.so, cam: X.KC(c13, [[c13, p14.hx + 0.3 * p14.r, p14.hy + 1.6 * p14.r, z14 * 0.96], [c14, p14.hx + 0.4 * p14.r, p14.hy + 1.7 * p14.r, z14 * 1.02]]),
    people: [{ ...X.who('me', p14, [[c13, 'pale246', q14.o]], { clipBelow: p14.hy + 3.2 * p14.r }), yawAt: OR.yawAt }], fore: [(g, tl, v, t) => B.sweatDrops(g, p14.hx, p14.hy, p14.rh, t, 3)] });
  // ---------- V15 "In the ER, surgeons": the surgeon hurries to his bed (er2_b), him propped up in pain ----------
  const EB = 'er2_b', RU = { arrive: 0.3 }, pDc = X.place(EB, [-0.42, 1.62, -1.86], 'surg', 'rush246', RU, 0.25, 1), o15 = { ex: 'pain' }, pP = propped(EB, 'hero', 'bedUp246', o15, -1); seat(EB, { p: pP, act: 'bedUp246', o: o15 });
  const zDc = min(X.headZ(pP, 360), 1080 / (abs(pP.hx - pDc.hx) + 3.4 * pP.r)), cxB = (pP.hx + pDc.hx) / 2, cyB = (pP.hy + pDc.hy) / 2 + 0.9 * pP.r, clipMid = pt(EB, 'blanket')[1];
  X.whip(c14, { dx: 150 });
  X.shot(EB, c14, c15, { label: '15 in the ER, the surgeon rushes in', so: { alarm: 1 }, cam: X.KC(c14, [[c14, cxB + 0.2 * pP.r, cyB, zDc * 0.85], [c15, cxB + 0.3 * pP.r, cyB, zDc * 0.9]]),   // full 1: FACE-CUT on his head at the right edge
    people: [X.who('doc', pDc, [[c14, 'rush246', RU]], { clipBelow: clipMid }), X.who('me', pP, [[c14 - 1, 'bedUp246', o15]], { clipBelow: pP.hy + 3.3 * pP.r })], fore: [layer(EB, 'mid')] });
  // ---------- V16 [board] "stop the bleeding just in time.": a gloved hand stitches the tear, the red fades ----------
  X.whip(c15, { zoom: 0.16 });
  X.board(B.spleenBoard, c15, tGag, { label: '16 board: surgeons stop the bleeding', bg: '#CC4E70', o: { mode: 'fix' }, cam: X.KC(c15, [[c15, 540, 960, 1.0], [tGag, 540, 990, 1.07]], false) });
  // ---------- V17 THE GAG, HARD CUT (music stops) "His little brother brings him a milkshake": er2_w, the kid at the bedside holds the shake out to him ----------
  const EW = 'er2_w', o17k = { at: w(9, 'brings') - tGag }, pKw = X.place(EW, 'nurse', 'kid', 'offer246', o17k, 0.22, -1), o17 = { ex: 'tired', smile: w(9, 'milkshake') - tGag }, pW = propped(EW, 'hero', 'bedUp246', o17);
  const zW = X.headZ(pKw, 520), cxW = pKw.hx - 0.5 * pKw.r, cyW = pKw.hy - 240 / zW, sS = 0.165 * ppm(EW, 'nurse') / 21;
  const shakeAt = (g, tl, v, t) => { const h = X.jointAt(pKw, 'offer246', t - tGag, o17k, 'CF'); g.save(); g.translate(h[0], h[1] - 1 * sS); g.scale(sS, sS); B.shakeDraw(g); g.restore(); };
  X.shot(EW, tGag, c17, { label: '17 his little brother brings him a milkshake', cam: X.KC(tGag, [[tGag, cxW, cyW, zW * 0.97], [c17, cxW, cyW, zW * 1.04]]),
    people: [{ ...X.who('kid', pKw, [[tGag, 'offer246', o17k]], { clipBelow: pKw.hy + 3.05 * pKw.r }), front: true }] });
  X.tops(tGag, c17, [shakeAt]);
  X.key(tGag, c17, 'shake', (t) => { const h = X.jointAt(pKw, 'offer246', t - tGag, o17k, 'CF'); return [h[0] - 5 * sS, h[1] - 14 * sS, h[0] + 5 * sS, h[1] + 8 * sS]; });
  // ---------- V18 "to say sorry, and asks for a sip.": er2_c, he holds the shake (biggest head); the kid beside the bed says sorry, then points at the straw: ONE SIP? ----------
  const EC = 'er2_c', o18 = { wideAt: w(9, 'sip') - c17 - 0.2 }, p18 = propped(EC, 'hero', 'bedShake246', o18); seat(EC, { p: p18, act: 'bedShake246', o: o18 });
  const o18k = { pointAt: w(9, 'asks') - c17 - 0.25, talkAt: w(9, 'asks') - c17 }, p18k = X.place(EC, [p18.hx + 2.5 * p18.r, p18.hy + 0.5 * p18.r, ppm(EC, 'head')], 'kid', 'beg246', o18k, 0.2, -1);
  const z18 = X.headZ(p18, 380), cx18 = (p18.hx + p18k.hx) / 2, cy18 = p18.hy + 1.5 * p18.r, W18 = 1.6 * p18k.r, H18 = 0.7 * p18k.r;
  const bx = min(max(p18k.hx - 0.4 * p18k.r, cx18 - 540 / z18 + W18 / 2 + 30), cx18 + 540 / z18 - W18 / 2 - 30), by = max(p18k.hy - 1.7 * p18k.r, cy18 - 960 / z18 + H18 + 60);
  X.whip(c17, { dx: -150 });
  X.shot(EC, c17, END, { label: '18 to say sorry, and asks for a sip', cam: X.KC(c17, [[c17, cx18, cy18, z18 * 0.97], [END, cx18, cy18, z18 * 1.04]]),
    people: [X.who('me', p18, [[c17 - 1, 'bedShake246', o18]], { clipBelow: p18.hy + 3.3 * p18.r }), X.who('kid', p18k, [[c17, 'beg246', o18k]], { clipBelow: p18.hy + 3.3 * p18.r })], fore: [layer(EC, 'blanket'), layer(EC, 'rails'),
      (g, tl, v, t) => { const k = ss((t - c17 - o18k.talkAt) / 0.25); if (k <= 0) return; g.save(); g.globalAlpha = k; g.translate(bx, by); g.scale(0.8 + 0.2 * k, 0.8 + 0.2 * k); const W = W18, H = H18;
        g.fillStyle = INK; g.beginPath(); g.roundRect(-W / 2 - 6, -H / 2 - 6, W + 12, H + 12, H * 0.4); g.fill(); g.beginPath(); g.moveTo(W * 0.05, H / 2); g.lineTo(W * 0.15, H / 2 + 0.35 * H); g.lineTo(W * 0.28, H / 2); g.fill();
        g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, H * 0.36); g.fill(); fitText(g, 'ONE SIP?', 0, 0, W * 0.86, H * 0.7, { col: INK }); g.restore(); }] });
  X.key(c17, END, 'shake', box(p18, 'bedShake246', o18, c17 - 1, 'CF', 0.5, 0.9));
  X.key(c17 + o18k.talkAt + 0.3, END, 'bubble', () => [bx - W18 / 2 - 8, by - H18 / 2 - 8, bx + W18 / 2 + 8, by + H18 / 2 + 0.35 * H18]);
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['shared', 'drink', 'died', "here's", 'party', 'sip', 'cup', 'mono', 'month', 'tired', 'sleeps', 'belly', 'spleen', 'swell', 'big', 'brother', 'body-slams', 'couch', 'tears', 'bleeding', 'ER', 'surgeons', 'time', 'milkshake', 'sorry'], yAt: (t) => (t >= tGag - 0.05 && t < c17 ? 640 : 1400) });
  X.sf(0.3, 'gulp', -16); X.sf(c1 - 0.1, 'whoosh', -12); X.sf(c1 + 0.2, 'ding', -16); X.sf(w(2, 'sip'), 'gulp', -14); X.sf(c4 + 0.3, 'thump', -20); X.sf(c4 + 0.8, 'thump', -20);
  X.sf(c5 - 0.1, 'whoosh', -10); X.sf(c8 - 0.1, 'whoosh', -10); X.sf(w(5, 'swell'), 'strain', -16); X.sf(c11 + 0.03, 'lowhit', -8); X.sf(c11 + 0.06, 'thump', -10);
  X.sf(c12 - 0.1, 'whoosh', -10); X.sf(w(7, 'tears') + 0.02, 'crack', -10); X.sf(c14 - 0.1, 'whoosh', -12); X.sf(c15 + 1.5, 'ding', -14); X.sf(tGag, 'lowhit', -10); X.sf(c17 + 0.15 + o18k.talkAt, 'pop', -16);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c1, c2, 'ward'], [c14, c15, 'ward'], [tGag, END, 'ward']] });
}
