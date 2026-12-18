// kit/wide/v3l250.js (W2w 12-18): s250 "What If You Cleaned Your Ears Too Deep". From kit/lib/spec-skeleton.js (U1) + the v3l244 bed/bath, v3l237 class, v3l216 clinic patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s250-SHOTLIST.md. Real look: hero guyA (curly black hair, s6) in a sky-blue tee; mom = girlE (the same s6 skin + black hair,
// family rule 12-18, female cast); classmate girlB (auburn, clearly different); doctor docA. Places: BATHROOM (bath_m mirror, bath_h shower, bath_s lid), BEDROOM (bed_teen_a
// front / bed_door side), CLASSROOM (class_a / class_b), CLINIC (clinic_c), KITCHEN (kitchen_e). Boards (kit/lib/boards250.js): the wax cut-away, the pop, the otoscope view.
// No board in the first 3 s; every board < 2.5 s; boards never back to back. The swab is 2D from his BACK hand to his back ear (outer ring of the head, never the eyes).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, fitText, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN, HAIRC } from '../lib/real.js';
import { reach, shoulderOf, headOf, holdAt } from './people.js';
import * as B from '../lib/boards250.js';
const frc = (x) => x - Math.floor(x);
const pump250 = (u) => 0.5 - 0.5 * Math.cos(2 * Math.PI * 2.6 * u);   // W2y: the frame-0 dig cycle (0 = out, 1 = pushed in)
const ANG = ['bath_m', 'bath_h', 'bath_s', 'bed_teen_a', 'bed_door', 'class_a', 'class_b', 'clinic_c', 'kitchen_e'];
const X = await S0('s250-cleaned-ears-too-deep', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyA, kind: 'tee', top: '#2FA8E8', pants: '#2A2E5A' };   // never change skin for a gag (pain = a flush, same skin)
CAST.mom = { ...REAL_CAST.girlE, skin: SKIN.s6, hairCol: HAIRC.black, top: '#E84A8A', pants: '#2A2E3A' };   // same skin + hair colour as the hero
CAST.mate = { ...REAL_CAST.girlB };
CAST.doc = { ...REAL_CAST.docA };
// ---------- acts (hands from the shoulder; the swab hand sits BEHIND and BELOW the ear, never over the eyes) ----------
// swab250 {seated, pushAt, popAt, noSwab}: the back hand twists a swab in his back ear; pushAt = a harder shove in; popAt = the jolt (shocked, pulls back)
ACTIONS.swab250 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated ?? 0 }), S = shoulderOf(P), Hd = headOf(P), tw = 1.6 * sin(t * 2 * PI * 3.2), ph = o.pushAt != null ? ss((t - o.pushAt) / 0.25) : 0, pk = o.popAt != null ? ss((t - o.popAt) / 0.1) : 0;
  reach(P, 'B', [Hd[0] - 30 + 5 * ph - 3 * pk + 0.5 * tw, Hd[1] + 26 + tw], 1.6); P.hB = 'fist';
  reach(P, 'F', [S[0] + 20, S[1] + 60], 0.3); P.hF = 'open'; P.head += 0.05 + 0.02 * sin(t * 2.3) - 0.08 * pk; P.lean += 0.02 * sin(t * 1.7) - 0.05 * pk;
  if (o.wig) { const d = pump250(t); reach(P, 'B', [Hd[0] - 30 + 9 * d + tw, Hd[1] + 26 - 3 * d + tw], 1.6); P.hB = 'fist';   // W2y FRAME 0: he really DIGS: the fist pumps the swab in and out (2.6/s), head tilts into it, body rocks
    P.head += 0.07 * d + 0.03 * sin(t * 7); P.lean += 0.08 * sin(t * 2 * PI * 1.3) + 0.05 * d; P.mouth = 0.1 + 0.3 * d; P.ex = d > 0.55 ? 'pain' : 'focus'; return P; }
  P.ex = pk > 0.3 ? 'shocked' : ph > 0.4 ? 'pain' : (o.ex || 'focus'); P.mouth = pk > 0.3 ? 0.6 : 0.12 + 0.06 * sin(t * 6); return P; };
// ear250 {seated, ex, shake}: the back hand cupped over his back ear (pain / can't hear), a small head shake; the front hand at his lap
ACTIONS.ear250 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: o.seated ?? 0 }), S = shoulderOf(P), Hd = headOf(P), sh = (o.shake ?? 1) * 0.05 * sin(t * 8);
  if (o.down) { reach(P, 'B', [S[0] + 14, S[1] + 62], 0.4); P.hB = 'open'; } else { reach(P, 'B', [Hd[0] - 13, Hd[1] + 14], 1.4); P.hB = 'palm'; } reach(P, 'F', [S[0] + 24, S[1] + 58 + 2 * sin(t * 3)], 0.4); P.hF = 'open';
  P.head += 0.06 + sh; P.lean += 0.03 * sin(t * 2.1); P.ex = o.ex || 'pain'; P.mouth = (o.ex === 'curious' ? 0.3 : 0.35) + 0.12 * sin(t * 5); return P; };
// shower250: in the stall (only the head shows over the frosted glass): eyes shut, a happy sway under the spray
ACTIONS.shower250 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}); P.head += 0.05 * sin(t * 2.4); P.lean += 0.03 * sin(t * 1.6); P.ex = 'asleep'; P.mouth = 0.2 + 0.15 * max(0, sin(t * 5)); return P; };
// scroll250 {seated}: on the bed, the phone at chest height, thumb tapping, head bowed, calm and happy (he hears nothing)
ACTIONS.scroll250 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), tap = max(0, sin(t * 2 * PI * 3));
  holdAt(P, 'F', 'phone', [S[0] + 30, S[1] + 38 + 3 * sin(t * 1.7)], 0.75); reach(P, 'B', [S[0] + 26 - 7 * tap, S[1] + 34 + 3 * tap], PI / 2); P.hB = 'point'; P.glow = 1;
  P.head = 0.3 + 0.06 * sin(t * 3.1); P.ex = frc(t * 0.6) < 0.4 ? 'happy' : 'focus'; P.mouth = 0.1; return P; };
// call250: mom at the counter, the front hand up at shoulder height (waving him down), mouth wide open calling; the back hand on her hip
ACTIONS.call250 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), wv = 7 * sin(t * 9);
  reach(P, 'F', [S[0] + 46, S[1] - 2 + wv], 1.2); P.hF = 'open'; reach(P, 'B', [S[0] + 6, S[1] + 62], 0.6); P.hB = 'fist';
  P.head -= 0.08; P.lean += 0.03 * sin(t * 2); P.ex = 'determined'; P.mouth = 0.55 + 0.25 * abs(sin(t * 6)); P.mouthO = 1; return P; };
// hips250: mom at his door, both fists on her hips, leaning in, shouting (pulses)
ACTIONS.hips250 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), pu = abs(sin(t * 5));
  reach(P, 'F', [S[0] + 26, S[1] + 64], 0.9); P.hF = 'fist'; reach(P, 'B', [S[0] - 12, S[1] + 64], 0.9); P.hB = 'fist';
  P.lean += 0.05 + 0.04 * pu; P.head -= 0.05; P.ex = 'determined'; P.mouth = 0.6 + 0.25 * pu; P.mouthO = 1; return P; };
// doc250 {tgt}: the doctor on the stool, the front hand brings the otoscope to the patient's ear (tgt = rig coords), leaning in to peer; the back hand on his knee
ACTIONS.doc250 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1, dangle: 1 }), k = ss((t - 0.1) / 0.35); P.lean += 0.08 * k + 0.015 * sin(t * 2); P.head -= 0.06 * k; const S = shoulderOf(P);
  reach(P, 'B', o.tgt ? [lerp(S[0] + 20, o.tgt[0], k), lerp(S[1] + 40, o.tgt[1], k)] : [S[0] + 20, S[1] + 40], 1.0); P.hB = 'fist';
  reach(P, 'F', [S[0] + 22, S[1] + 62], 0.3); P.hF = 'open'; P.ex = 'focus'; P.mouth = 0.1; return P; };
// mate250: the classmate at her desk, talking to him with a hand gesture (her words come out as bubbles), laughing
ACTIONS.mate250 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P);
  reach(P, 'F', [S[0] + 38 + 6 * sin(t * 5), S[1] + 34 + 4 * sin(t * 7)], 0.9); P.hF = 'open'; reach(P, 'B', [S[0] + 18, S[1] + 60], 0.3);
  P.head += 0.04 * sin(t * 3); P.lean += 0.03 * sin(t * 2.2); P.ex = 'happy'; P.mouth = 0.15 + 0.4 * abs(sin(t * 9)); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seat = (ang, q) => { (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const J = (p, act, o, t0, name = 'CF') => (t) => X.jointAt(p, act, t - t0, o, name);
  const camOn = (p, t0, t1, z, dx = 0, dy = 1.2, k0 = 0.97, k1 = 1.04) => X.KC(t0, [[t0, p.hx + dx * p.r, p.hy + dy * p.r, z * k0], [t1, p.hx + dx * p.r, p.hy + dy * p.r, z * k1]]);
  // his back ear (plate px): behind + a bit below the head centre (the outer ring), so nothing reaches the eye zone
  // the real look draws the BACK arm mirrored across the head (gate 1 stills): the drawn back hand = CB mirrored about the head joint 'Hd'
  // gate 2 stills: p.hx/hy = the drawn head centre. swab250's back hand is drawn at the head's -f side (so that ear = -f); ear250's cupped hand shows at the +f side (that ear = +f)
  const earOf = (p, act, o, t0, sd = 1) => { const h0 = X.jointAt(p, act, 0, o, 'Hd'); return (t) => { const h = X.jointAt(p, act, t - t0, o, 'Hd'); return [p.hx + (h[0] - h0[0]) + sd * p.f * 0.9 * p.r, p.hy + (h[1] - h0[1]) + 0.12 * p.r]; }; };
  const backHand = (p, act, o, t0) => (t) => X.jointAt(p, act, t - t0, o, 'CB');
  const swabOn = (p, act, o, t0) => (g, tl, v, t) => { const e = earOf(p, act, o, t0, -1)(t), d = o.wig ? pump250(t - t0) : 0, h = backHand(p, act, o, t0)(t);   // W2y: the swab runs from his FIST (CB = the drawn fist, checked on the dry 'ar' log) into the ear; it slides in with the pump
    const E = [e[0] + p.f * (0.03 + 0.08 * d) * p.r, e[1] - 0.3 * p.r], L = Math.hypot(E[0] - h[0], E[1] - h[1]) || 1, k = 0.55 - 0.16;   // tip at the drawn ear (gate stills); only ~0.16 r of stick shows past the fist (a short swab, not a chopstick)
    B.swab(g, [h[0] + (E[0] - h[0]) / L * k * p.r, h[1] + (E[1] - h[1]) / L * k * p.r], E, p.r); };
  const ringOn = (p, act, o, t0, from = -99) => (g, tl, v, t) => { if (t >= from) B.rings(g, earOf(p, act, o, t0)(t), p.r, t, p.f, ss((t - from) / 0.2)); };
  const desk = (ang, key = 'head', y) => { const m = ppm(ang, key); return [pt(ang, key)[0], (y ?? pt(ang, 'deskTop')[1]) - 0.4 * m, m]; };
  const HM = 0.45;   // real-scale standing adults in the kitchen
  // ---- word times (exact cloud words) ----
  const t2 = w(1, 'he') - 0.05, tL2 = w(2, 'Every') - 0.05, tHe2 = w(2, 'he') - 0.05, tDigs = w(2, 'digs'), tCot = w(2, 'cotton') - 0.05, tWax = w(3, 'the') - 0.05;
  const tEar = w(4, 'eardrum') - 0.05, tL5 = w(5, 'One') - 0.05, tPush = w(5, 'pushes'), tA5 = w(5, 'a') - 0.05, tPop = w(5, 'pop'), tL6 = w(6, 'Pain') - 0.05, tAnd6 = w(6, 'and') - 0.05, tRing = w(6, 'ringing');
  const tL7 = w(7, 'The') - 0.05, tSees = w(7, 'sees') - 0.05, tTiny = w(7, 'tiny'), tL8 = w(8, 'For') - 0.05, tSounds = w(8, 'sounds') - 0.05, tL9 = w(9, 'His') - 0.05, tCalls = w(9, 'calls'), tGag = w(9, 'and') - 0.05;
  // ---------- V1 FRAME 0: at the bathroom mirror, he twists a cotton swab deep in his ear (bath_m, bright) ----------
  const BM = 'bath_m', O1 = { wig: 1 }, p1 = standOn(X, BM, 'mir', 'hero', 'swab250', O1, 1), z1 = X.headZ(p1, 430);
  X.shot(BM, 0, t2, { label: '1 he digs a cotton swab deep in his ear', cam: camOn(p1, 0, t2, z1, -0.3, 1.5, 0.96, 1.04), people: [X.who('me', p1, [[-0.2, 'swab250', O1]])], fore: [swabOn(p1, 'swab250', O1, -0.2), layer(BM, 'vanity')] });
  X.key(0, t2, 'swab', (t) => { const h = backHand(p1, 'swab250', O1, -0.2)(t), s = 0.7 * p1.r; return [h[0] - s, h[1] - s, h[0] + s, h[1] + s]; });
  // ---------- V2 'he couldn't hear. Here's why.' class_b: the classmate talks, he cups his ear, lost (a new place, a new side) ----------
  const CB = 'class_b', mL = ppm(CB, 'headL'), dkL = pt(CB, 'headL')[1] + (pt(CB, 'deskTop')[1] - pt(CB, 'head')[1]) * mL / ppm(CB, 'head');
  const O2 = { seated: 1, ex: 'curious', shake: 1.4 }, p2 = X.place(CB, desk(CB), 'hero', 'ear250', O2, 0.25, 1); seat(CB, { p: p2, act: 'ear250', o: O2 });
  const p2m = X.place(CB, [pt(CB, 'headL')[0], dkL - 0.4 * mL, mL], 'mate', 'mate250', { seated: 1 }, 0.25, 1); (SE[CB] = SE[CB] || []).push(carSeat(X, { p: p2m, act: 'mate250', o: { seated: 1 } })); const z2 = min(X.headZ(p2, 360), 980 / (abs(p2.hx - p2m.hx) + 3.2 * p2.r));
  X.whip(t2, { dx: 150 });
  X.shot(CB, t2, tL2, { label: '2 he cannot hear his classmate', cam: X.KC(t2, [[t2, (p2.hx + p2m.hx) / 2, p2.hy + 140 / z2, z2 * 0.97], [tL2, (p2.hx + p2m.hx) / 2, p2.hy + 140 / (z2 * 1.04), z2 * 1.04]]),
    people: [X.who('mate', p2m, [[t2 - 1, 'mate250', { seated: 1 }]], { clipBelow: dkL + 30 * mL / ppm(CB, 'head') }), X.who('me', p2, [[t2 - 1, 'ear250', O2]], { clipBelow: pt(CB, 'deskTop')[1] + 30 })],
    fore: [layer(CB, 'mid'), (g, tl, v, t) => B.waves(g, [p2m.hx + 0.9 * p2m.r, p2m.hy + 0.3 * p2m.r], earOf(p2, 'ear250', O2, t2 - 1)(t), p2.r, t, 0.9)] });
  // ---------- V3 'Every day after his shower,' in the shower stall: only his head over the frosted glass, the spray + steam (bath_h) ----------
  const BH = 'bath_h', p3 = standOn(X, BH, 'sh', 'hero', 'shower250', {}, 1), z3 = X.headZ(p3, 420), shP = pt(BH, 'showerhead');
  X.whip(tL2, { dx: -150 });
  X.shot(BH, tL2, tHe2, { label: '3 every day after his shower', cam: camOn(p3, tL2, tHe2, z3, 0, 0.9), people: [X.who('me', p3, [[tL2 - 0.3, 'shower250', {}]])],
    fore: [(g, tl, v, t) => { g.save(); g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const ph = frc(t * 2.2 + i / 9), x0 = shP[0] + (i - 4) * 0.09 * p3.r, x1 = x0 + (i - 4) * 0.2 * p3.r, y0 = shP[1] + 20, y1 = p3.hy - 1.05 * p3.r;
      g.globalAlpha = 0.55; g.strokeStyle = '#DFF6FF'; g.lineWidth = 0.04 * p3.r; g.setLineDash([0.18 * p3.r, 0.14 * p3.r]); g.lineDashOffset = -ph * 0.64 * p3.r; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); } g.restore(); }, layer(BH, 'glass'), (g, tl, v, t) => { B.steamy(g, p3.hx - 2.3 * p3.r, p3.hy + 2.2 * p3.r, 1.6 * p3.r, t, 0.9); B.steamy(g, p3.hx + 2.3 * p3.r, p3.hy + 2.2 * p3.r, 1.6 * p3.r, t + 3, 0.9); }] });
  // ---------- V4 'he digs in his ears' on his bed edge, the swab twisting (bed_teen_a front) ----------
  const BA = 'bed_teen_a', O4 = { seated: 1 }, p4 = X.place(BA, 'head', 'hero', 'swab250', O4, 0.25, 1), z4 = X.headZ(p4, 420); seat(BA, { p: p4, act: 'swab250', o: O4 });
  X.whip(tHe2, { dx: 150 });
  X.shot(BA, tHe2, tCot, { label: '4 he digs in his ears (bed edge)', cam: camOn(p4, tHe2, tCot, z4, -0.4, 1.0), people: [X.who('me', p4, [[tHe2 - 0.3, 'swab250', O4]])], fore: [layer(BA, 'mid'), swabOn(p4, 'swab250', O4, tHe2 - 0.3)] });
  // ---------- V5 'with a cotton swab. But he's just pushing' the side view (bed_door, 90 deg): he shoves it in harder ----------
  const BD = 'bed_door', O5 = { seated: 1, pushAt: w(3, 'pushing') - tCot }, p5 = X.place(BD, 'head', 'hero', 'swab250', O5, 0.25, 1), z5 = X.headZ(p5, 400); seat(BD, { p: p5, act: 'swab250', o: O5 });
  X.whip(tCot, { dx: -150 });
  X.shot(BD, tCot, tWax, { label: '5 the cotton swab, pushing deeper (side)', cam: camOn(p5, tCot, tWax, z5, -0.2, 0.9), people: [X.who('me', p5, [[tCot, 'swab250', O5]])], fore: [swabOn(p5, 'swab250', O5, tCot)] });
  // ---------- V6 [board] 'the wax deeper. It packs hard against his' the canal cut-away: the swab shoves the wax onto the eardrum ----------
  X.whip(tWax, { zoom: 0.16 });
  X.board(B.waxBoard, tWax, tEar, { label: '6 board: the swab packs the wax onto the eardrum', bg: '#E8A07A', cam: X.KC(tWax, [[tWax, 540, 960, 1.0], [tEar, 560, 960, 1.07]], false) });
  // ---------- V7 'eardrum.' back on the bed: his ear feels plugged, he presses it, frowning (bed_teen_a) ----------
  const O7 = { seated: 1, ex: 'worried', shake: 1.6 }, p7 = X.place(BA, 'head', 'hero', 'ear250', O7, 0.25, 1), z7 = X.headZ(p7, 400); seat(BA, { p: p7, act: 'ear250', o: O7 });
  X.whip(tEar, { dx: 150 });
  X.shot(BA, tEar, tL5, { label: '7 his ear feels plugged', cam: camOn(p7, tEar, tL5, z7, -0.4, 1.0), people: [X.who('me', p7, [[tEar - 0.4, 'ear250', O7]])], fore: [layer(BA, 'mid')] });
  // ---------- V8 'One morning, he pushes harder and feels' at the mirror in the morning sun: a hard shove (bath_m) ----------
  const O8 = { pushAt: tPush - tL5 + 0.05 }, p8 = standOn(X, BM, 'mir', 'hero', 'swab250', O8, 1), z8 = X.headZ(p8, 400);
  X.whip(tL5, { dx: -150 });
  X.shot(BM, tL5, tA5, { label: '8 one morning he pushes harder', cam: camOn(p8, tL5, tA5, z8, -0.3, 1.5, 0.98, 1.06), people: [X.who('me', p8, [[tL5, 'swab250', O8]])], fore: [swabOn(p8, 'swab250', O8, tL5), layer(BM, 'vanity')] });
  X.key(tL5, tA5, 'swab', (t) => { const h = backHand(p8, 'swab250', O8, tL5)(t), s = 0.7 * p8.r; return [h[0] - s, h[1] - s, h[0] + s, h[1] + s]; });
  // ---------- V9 [board] 'a sharp pop.' the eardrum face-on: pressed ... POP (flash, crack, rings) ----------
  X.board(B.popBoard, tA5, tL6, { label: '9 board: the eardrum pops', bg: '#E2506A', o: { popAt: tPop - tA5 }, cam: X.KC(tA5, [[tA5, 540, 960, 1.0], [tL6, 540, 960, 1.08]], false) });
  // ---------- V10 'Pain shoots through his head,' on the closed toilet lid, clutching his ear, wincing (bath_s) ----------
  const BS = 'bath_s', O10 = { seated: 1, shake: 2 }, p10 = X.place(BS, 'loHip', 'hero', 'ear250', O10, 0.25, -1, { by: 'hip' }), z10 = X.headZ(p10, 340); seat(BS, { p: p10, act: 'ear250', o: O10 });
  X.whip(tL6, { dx: 150 }); X.shake(tL6 + 0.05, 12, 0.3);
  X.shot(BS, tL6, tAnd6, { label: '10 pain shoots through his head', cam: camOn(p10, tL6, tAnd6, z10, 0.2, 1.7), people: [X.who('me', p10, [[tL6, 'ear250', O10]])], fore: [ringOn(p10, 'ear250', O10, tL6, tL6 + 0.1)] });
  // ---------- V11 'and that ear goes muffled and ringing' the side view on his bed: hand over the ear, ringing arcs (bed_door) ----------
  const O11 = { seated: 1, ex: 'worried', shake: 0.8 }, p11 = X.place(BD, 'head', 'hero', 'ear250', O11, 0.25, 1), z11 = X.headZ(p11, 400); seat(BD, { p: p11, act: 'ear250', o: O11 });
  X.whip(tAnd6, { dx: -150 });
  X.shot(BD, tAnd6, tL7, { label: '11 the ear goes muffled and ringing', cam: camOn(p11, tAnd6, tL7, z11, -0.2, 0.9, 0.96, 1.05), people: [X.who('me', p11, [[tAnd6 - 0.3, 'ear250', O11]])], fore: [ringOn(p11, 'ear250', O11, tAnd6 - 0.3, tRing - 0.6)] });
  // ---------- V12 'The doctor looks inside' clinic_c: he sits facing away, the doctor brings the otoscope to his ear ----------
  const KC = 'clinic_c', PO = { seated: 1, dangle: 1, ex: 'worried', shake: 0, down: 1 }, pPat = X.place(KC, 'patHip', 'hero', 'ear250', PO, 0.25, 1, { by: 'hip' });
  const eP = earOf(pPat, 'ear250', PO, tL7 - 0.3)(tL7 + 0.6);
  let pDoc = X.place(KC, 'docHip', 'doc', 'doc250', { seated: 1, dangle: 1 }, 0.25, -1, { by: 'hip' });
  const DO = { seated: 1, dangle: 1, tgt: [(eP[0] + 0.45 * pPat.r - pDoc.x) / (pDoc.sc * pDoc.f), (eP[1] + 0.25 * pPat.r - pDoc.y) / pDoc.sc] };
  pDoc = X.place(KC, 'docHip', 'doc', 'doc250', DO, 0.25, -1, { by: 'hip' }); seat(KC, { p: pPat, act: 'ear250', o: PO }); seat(KC, { p: pDoc, act: 'doc250', o: DO });
  const zT = min(X.headZ(pPat, 300), 1080 / (abs(pDoc.hx - pPat.hx) + 4.4 * pPat.r)), cxT = (pPat.hx - pPat.r + pDoc.hx + pDoc.r) / 2, cyT = (pPat.hy + pDoc.hy) / 2 + 1.0 * pPat.r;
  const scopeOn = (g, tl, v, t) => { const h = X.jointAt(pDoc, 'doc250', t - tL7 + 0.1, DO, 'CB'), e = earOf(pPat, 'ear250', PO, tL7 - 0.3)(t), r = pPat.r, dx = e[0] - h[0], dy = e[1] - h[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, tip = [h[0] + ux * min(L, 0.75 * r), h[1] + uy * min(L, 0.75 * r)];
    g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.3 * r; g.beginPath(); g.moveTo(h[0], h[1] + 0.05 * r); g.lineTo(h[0] - 0.05 * r, h[1] + 0.55 * r); g.stroke(); g.strokeStyle = '#3A3F4A'; g.lineWidth = 0.2 * r; g.stroke();
    g.fillStyle = INK; g.beginPath(); g.moveTo(h[0] - uy * 0.2 * r, h[1] + ux * 0.2 * r); g.lineTo(tip[0] - uy * 0.05 * r, tip[1] + ux * 0.05 * r); g.lineTo(tip[0] + uy * 0.05 * r, tip[1] - ux * 0.05 * r); g.lineTo(h[0] + uy * 0.2 * r, h[1] - ux * 0.2 * r); g.closePath(); g.fill();
    g.fillStyle = '#C9D2DE'; g.beginPath(); g.moveTo(h[0] - uy * 0.14 * r, h[1] + ux * 0.14 * r); g.lineTo(tip[0] - uy * 0.03 * r, tip[1] + ux * 0.03 * r); g.lineTo(tip[0] + uy * 0.03 * r, tip[1] - ux * 0.03 * r); g.lineTo(h[0] + uy * 0.14 * r, h[1] - ux * 0.14 * r); g.closePath(); g.fill();
    glow(g, tip[0], tip[1], 0.5 * r, 'rgba(255,250,200,0.9)', 0.5); g.restore(); };
  X.whip(tL7, { dx: 150 });
  X.shot(KC, tL7, tSees, { label: '12 the doctor looks inside his ear', cam: X.KC(tL7, [[tL7, cxT, cyT, zT * 0.98], [tSees, cxT, cyT - 0.06 * pPat.r, zT * 1.04]]),
    people: [X.who('me', pPat, [[tL7 - 0.3, 'ear250', PO]]), X.who('doc', pDoc, [[tL7 - 0.1, 'doc250', DO]])], fore: [scopeOn] });
  X.key(tL7, tSees, 'scope', (t) => { const h = X.jointAt(pDoc, 'doc250', t - tL7 + 0.1, DO, 'CB'), s = 0.6 * pPat.r; return [h[0] - s, h[1] - s, h[0] + s, h[1] + s]; });
  // ---------- V13 [board] 'and sees a tiny tear in his eardrum.' the otoscope view: the pearly drum, a small dark tear, a red ring finds it ----------
  X.whip(tSees, { zoom: 0.16 });
  X.board(B.scopeBoard, tSees, tL8, { label: '13 board: a tiny tear in his eardrum', bg: '#05060A', o: { tearAt: tTiny - tSees }, cam: X.KC(tSees, [[tSees, 540, 960, 1.0], [tL8, 540, 940, 1.08]], false) });
  // ---------- V14 'For weeks, everything on that side' class_a: the room talks, the sound reaches his ear all wobbly, he leans in, hand at his ear ----------
  const CA = 'class_a', O14 = { seated: 1, ex: 'worried', shake: 1 }, p14 = X.place(CA, desk(CA), 'hero', 'ear250', O14, 0.25, 1), z14 = X.headZ(p14, 380); seat(CA, { p: p14, act: 'ear250', o: O14 });
  X.whip(tL8, { dx: -150 });
  X.shot(CA, tL8, tSounds, { label: '14 for weeks everything sounds wobbly', cam: X.KC(tL8, [[tL8, p14.hx + 0.2 * p14.r, p14.hy + 140 / z14, z14 * 0.97], [tSounds, p14.hx + 0.2 * p14.r, p14.hy + 140 / (z14 * 1.05), z14 * 1.05]]),
    people: [X.who('me', p14, [[tL8 - 0.5, 'ear250', O14]], { clipBelow: pt(CA, 'deskTop')[1] + 30 })],
    fore: [layer(CA, 'mid'), (g, tl, v, t) => { const e = earOf(p14, 'ear250', O14, tL8 - 0.5)(t); B.waves(g, [e[0] + 2.6 * p14.r, e[1] - 0.6 * p14.r], e, p14.r, t, 0.95); B.waves(g, [e[0] - 2.4 * p14.r, e[1] - 1.4 * p14.r], [e[0] - 0.9 * p14.r, e[1]], p14.r, t + 0.4, 0.8, '#FFE14A'); }] });
  // ---------- V15 'sounds like he's underwater.' class_b, the classmate talks: her words come out as BUBBLES, the room goes blue + wavy (underwater) ----------
  const O15 = { seated: 1 }, p15m = X.place(CB, [pt(CB, 'headL')[0], dkL - 0.4 * mL, mL], 'mate', 'mate250', O15, 0.25, 1), z15 = X.headZ(p15m, 330);
  X.whip(tSounds, { dx: 150 });
  X.shot(CB, tSounds, tL9, { label: '15 like he is underwater (her words = bubbles)', cam: X.KC(tSounds, [[tSounds, p15m.hx + 0.9 * p15m.r, p15m.hy + 140 / z15, z15 * 0.97], [tL9, p15m.hx + 0.95 * p15m.r, p15m.hy + 140 / (z15 * 1.05), z15 * 1.05]]),
    people: [X.who('mate', p15m, [[tSounds - 0.5, 'mate250', O15]], { clipBelow: dkL + 30 * mL / ppm(CB, 'head') })],
    fore: [layer(CB, 'mid'), (g, tl, v, t) => { const k = ss((t - tSounds) / 0.3); B.bubbles(g, p15m.hx + 2.4 * p15m.r, p15m.hy + 0.2 * p15m.r, 0.9 * p15m.r, t, 14, k); }] });
  // ---------- V16 'His mom calls him for dinner,' in the kitchen, waving + calling up the stairs (kitchen_e) ----------
  const KE = 'kitchen_e', p16 = X.place(KE, [0.7, 1.49, -1.75], 'mom', 'call250', {}, HM, 1), z16 = X.headZ(p16, 380);
  X.whip(tL9, { dx: -150 });
  X.shot(KE, tL9, tGag, { label: '16 mom calls him for dinner', cam: X.KC(tL9, [[tL9, 540 / 0.7 + 2, min(2880 - 960 / 0.7 - 4, p16.hy + 1.3 * p16.r), 0.7], [tGag, 540 / 0.7 + 2, min(2880 - 960 / 0.7 - 4, p16.hy + 1.3 * p16.r), 0.73]]), people: [X.who('mom', p16, [[tL9 - 0.3, 'call250', {}]])],
    fore: [(g, tl, v, t) => B.shout(g, p16.hx - 1.5 * p16.r, p16.hy - 1.3 * p16.r, 2.0 * p16.r, 0.85 * p16.r, 'DINNER!', [p16.hx - 0.5 * p16.r, p16.hy - 0.2 * p16.r], ss((t - tCalls + 0.1) / 0.2), t, 0)] });
  // ---------- V17 THE GAG (hard cut, music stops): 'and for once, he really doesn't hear her.' mom shouts at his door, he scrolls on his bed, calm (bed_door) ----------
  const OG = { seated: 1 }, pG = X.place(BD, 'head', 'hero', 'scroll250', OG, 0.25, 1); seat(BD, { p: pG, act: 'scroll250', o: OG });
  // W3b: the mom is now REAL size (HM, the same as the kitchen) and STANDS in the doorway: placed by the head, then shifted so her back ankle (+ sole) lands on the hall floor (y 0.02)
  const MD = [2.38, 1.49, -1.12], pM = X.place(BD, MD, 'mom', 'hips250', {}, HM, -1), aM = X.jointAt(pM, 'hips250', 0, {}, 'AB'), dyM = X.proj(BD, [MD[0], 0.02, MD[2]])[1] - aM[1] - 0.12 * pM.r;
  // W3b gate 1: the duvet (in the back plate) hides the doorway floor, so her shins are hidden behind the duvet (see duvetOver below): she stands BEHIND the bed.
  // W3b: the kitchen cam (V16) keeps z 0.70-0.73, left-aligned (the DINNER! bubble fits), and its bottom inside the plate (the old cam showed a black band under the floor).
  pM.y += dyM; pM.hy += dyM; pM.chest = [pM.chest[0], pM.chest[1] + dyM]; pM.belly = [pM.belly[0], pM.belly[1] + dyM];
  // W3b full-size check: the duvet edge slopes (plate y 2016 at x 540 -> 2058 at x 760), a flat clip left a sliver of doorway under her leg. So her legs are cut at 2075 and the
  // plate's duvet is re-drawn over them along its real outline (x 540-770 only: the hero starts at x ~787).
  const DUV = [[540, 2015], [560, 2016], [580, 2019], [600, 2022], [620, 2025], [640, 2028], [660, 2032], [680, 2037], [700, 2043], [720, 2049], [740, 2055], [770, 2057]], backBD = layer(BD, 'back');
  const duvetOver = (g, tl, v, t) => { g.save(); g.beginPath(); g.moveTo(540, 2300); for (const [x, y] of DUV) g.lineTo(x, y); g.lineTo(770, 2300); g.closePath(); g.clip(); backBD(g, tl, v, t); g.restore(); };
  const zG = min(X.headZ(pG, 330), 1000 / (abs(pM.hx - pG.hx) + 3.2 * pG.r)), cxG = (pG.hx + pM.hx) / 2, cyG = (pG.hy + pM.hy) / 2 + 0.9 * pG.r;
  X.shot(BD, tGag, END, { label: '17 gag: mom yells at his door, he does not hear a thing', cam: X.KC(tGag, [[tGag, cxG, cyG, zG * 0.98], [END, cxG, cyG, zG * 1.03]]),
    people: [X.who('mom', pM, [[tGag - 0.3, 'hips250', {}]], { clipBelow: 2075 }), X.who('me', pG, [[tGag - 0.5, 'scroll250', OG]])],
    fore: [duvetOver, (g, tl, v, t) => { const k = ss((t - tGag - 0.15) / 0.2); B.shout(g, pM.hx + 0.4 * pG.r, pM.hy - 1.0 * pG.r, 2.4 * pG.r, 1.0 * pG.r, 'DINNER!!', [pM.hx + 0.1 * pG.r, pM.hy - 0.1 * pG.r], k, t, 0.6);
      B.bubbles(g, pG.hx - 0.9 * pG.r, pG.hy - 0.6 * pG.r, 0.6 * pG.r, t, 6, 0.8 * k); }] });
  X.key(tGag, END, 'phone', (t) => { const h = X.jointAt(pG, 'scroll250', t - tGag + 0.5, OG, 'CF'), s = 0.45 * pG.r; return [h[0] - s, h[1] - s, h[0] + s, h[1] + s]; });
  // ---------- plates ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound ----------
  X.caps({ em: ['cleaned', 'deep,', "couldn't", 'hear.', 'shower,', 'digs', 'cotton', 'swab.', 'wax', 'deeper.', 'packs', 'eardrum.', 'harder', 'pop.', 'Pain', 'muffled', 'ringing.', 'doctor', 'tiny', 'tear', 'weeks,', 'underwater.', 'mom', 'dinner,', 'really', "doesn't", 'hear'], yAt: (t) => (t >= tGag - 0.05 ? 1700 : 1400) });   // W3b: in the gag the captions sit below the door floor (her feet stay visible)
  X.sf(t2, 'whoosh', -13); X.sf(tDigs, 'squish', -16); X.sf(tWax, 'whoosh', -12); X.sf(w(4, 'packs') + 0.1, 'squish', -12);
  X.sf(tPop, 'pop', -7); X.sf(tPop + 0.05, 'lowhit', -12); X.sf(tRing - 0.2, 'beep', -20); X.sf(tSees, 'whoosh', -13); X.sf(tTiny + 0.3, 'ding', -14);
  X.sf(tGag, 'lowhit', -9);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[tL2, tHe2, 'room']] });
}
