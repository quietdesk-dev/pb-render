// kit/wide/v3l335.js (W8f 12-20, K2/K3): s335 "What If You Breathed Helium From a Balloon". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing twice, no two boards in a row, objects have no faces. Hero = a TEEN GIRL (girlC, black bob); friends = girlB (auburn ponytail) + guyB (blonde); doctor = docA.
// Shots (who: pose): 1a living_a_party hero drink(balloon, frame 0) | 1b er2_c hero lieBed (flash-forward) | 2 kitchen_c hero wave + party balloons | 3 living_b_party hero drink + friend laughs |
//   4a kitchen_e friends cheer | 4b living_c_party hero drink BIG balloon | 5a board lungs | 5b living_a_party hero clutchChest | 6a kitchen_a hero stand, eyes roll | 6b living_w_party hero fall |
//   7a kitchen_b friend phoneCall | 7b er_adult_a hero lieBed | 8a er_adult_b doctor talk | 8b er2_a hero sitChair shaken | 9a class_b two friends beg | 9b class_a hero armsCrossed BIG (punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards335.js';
const ANG = ['living_a_party', 'er2_c', 'kitchen_c', 'living_b_party', 'kitchen_e', 'living_c_party', 'kitchen_a', 'living_w_party', 'kitchen_b', 'er_adult_a', 'er_adult_b', 'er2_a', 'class_b', 'class_a'];
const X = await S0('s335-breathed-helium', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.girlC, kind: 'hoodie', top: '#E8503A', pants: '#2F3A5A', s: 0.96 };       // a teen girl
CAST.fr1 = { ...REAL_CAST.girlB, kind: 'tee', top: '#2FA860', pants: '#8FB0DA' };                    // friend: auburn ponytail
CAST.fr2 = { ...REAL_CAST.guyB, kind: 'jacket', top: '#3A6AC8', inner: '#F4F2EC' };                  // friend: blonde guy
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw335 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.05) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const CM = (p, zb, up = 1.5, dx = 0.3) => { const z = X.headZ(p, zb); return [p.hx + dx * p.r, p.hy + up * p.r, z]; };
  // ---- cut times ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c3 = L0(3), c4 = L0(4), c4b = w(4, 'she') - 0.05, c5 = L0(5), c5b = w(5, 'in') - 0.05, c6 = L0(6), c6b = w(6, 'and') - 0.05, c7 = L0(7), c7b = w(7, 'paramedics') - 0.05, c8 = L0(8), c8b = w(8, 'and') - 0.05, c9 = L0(9), c9b = w(9, 'She') - 0.7;
  const bob = (o) => ({ sw: 0.3, ...o });
  // ---------- 1a FRAME 0 "This girl breathed helium" (living_a_party): on the couch she breathes in from a red balloon ----------
  const LA = 'living_a_party', o1 = PS('drink', { prop: 'bal335', seated: 1, furn: false, at: -0.3, sip: 1.6, tipA: 0.15, ex: 'happy', sw: 0.4 }), q1 = seated(LA, 'couchHip', 'hero', 'sw335', o1, 1), p1 = q1.p, cam1 = CM(p1, 360, 1.5, 0.3);
  X.shot(LA, 0, c1, { label: '1a she breathed helium (frame 0: on the party couch, a red balloon at her lips)', cam: push(0, c1, ...cam1, 1.05), people: [X.who('me', p1, [[-1, 'sw335', q1.o]])], fore: [layer(LA, 'table')] });
  // ---------- 1b "and landed in the ER. Here's why." (er2_c, flash-forward): in the ER bed, worried ----------
  const E2 = 'er2_c', o2 = PS('lieBed', { ex: 'worried', ex2: 'tired', exAt: 1.5 }), p2 = X.place(E2, 'head', 'hero', 'sw335', o2, 0.25, 1), z2 = X.headZ(p2, 330);
  X.shot(E2, c1, c2, { label: '1b landed in the ER (flash-forward: in the ER bed, worried)', cam: push(c1, c2, ...cc(p2.hx + 0.5 * p2.r, p2.hy + 0.6 * p2.r, z2 * 0.98), 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw335', o2]], { clipBelow: p2.hy + 1.15 * p2.r }), front: true }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- 2 "At her friend's party, there are balloons everywhere." (kitchen_c): she waves hello, a bunch of balloons floats behind ----------
  const KC = 'kitchen_c', o3 = PS('wave', { at: 0.2, ex: 'happy', sw: 0.4 }), p3 = standOn(X, KC, 'counter', 'hero', 'sw335', o3, 1), cam3 = CM(p3, 330, 1.7, 0.2);
  X.shot(KC, c2, c3, { label: "2 at her friend's party balloons everywhere (kitchen: she waves, a bunch of balloons at the ceiling)", cam: push(c2, c3, ...cam3, 1.04),
    people: [X.who('me', p3, [[c2 - 1, 'sw335', o3]])], fore: [(g, tl, v, t) => B.partyBalloons(g, p3.hx + 2.3 * p3.r, p3.hy - 0.5 * p3.r, p3.r * 0.1, t)] });
  // ---------- 3 "She breathes in from one to make her voice squeaky." (living_b_party): behind the couch she sips air from a balloon, a friend laughs ----------
  const LB = 'living_b_party', o4 = PS('drink', { prop: 'bal335', at: 1.4, sip: 1.2, tipA: 0.15, ex: 'happy', sw: 0.3 }), p4 = standOn(X, LB, 'behind', 'hero', 'sw335', o4, 1);
  const o4f = PS('sitCouch', { ex: 'happy', sw: 0.5 }), q4f = seated(LB, 'couchHip2', 'fr2', 'sw335', o4f, -1);
  X.shot(LB, c3, c4, { label: '3 she breathes in from one to make her voice squeaky (behind the couch, balloon at her lips, a friend on the couch grins)', cam: push(c3, c4, ...cc(p4.hx + 1.4 * p4.r, p4.hy + 1.5 * p4.r, X.headZ(p4, 280)), 1.04),
    people: [X.who('me', p4, [[c3 - 1, 'sw335', o4]]), X.who('f', q4f.p, [[c3 - 1, 'sw335', q4f.o]])], fore: [layer(LB, 'couch')] });
  // ---------- 4a "Everyone laughs," (kitchen_e): two friends crack up ----------
  const KE = 'kitchen_e', oA = PS('cheer', { at: 0.1, ex: 'happy', sw: 0.2 }), oB = PS('shrug', { at: 0.1, ex: 'happy', sw: 0.2 }), fh = pt(KE, 'fridgeHead'), pA = X.place(KE, 'fridgeHead', 'fr1', 'sw335', oA, 0.25, 1), pB = X.place(KE, [fh[0] - 330, fh[1] + 20, ppm(KE, 'fridgeHead')], 'fr2', 'sw335', oB, 0.25, 1);
  X.shot(KE, c4, c4b, { label: '4a everyone laughs (kitchen: two friends crack up, one cheers, one shrugs and grins)', cam: push(c4, c4b, ...cc((pA.hx + pB.hx) / 2, pA.hy + 1.5 * pA.r, X.headZ(pA, 300) * 0.9), 1.04),
    people: [X.who('f1', pA, [[c4 - 1, 'sw335', oA]]), X.who('f2', pB, [[c4 - 1, 'sw335', oB]])], fore: [layer(KE, 'mid')] });
  // ---------- 4b "so she takes a much bigger breath." (living_c_party): in the armchair, a BIG yellow balloon at her lips ----------
  const LC = 'living_c_party', o5 = PS('drink', { prop: 'bal335b', seated: 1, furn: false, at: 0.1, sip: 1.6, tipA: 0.15, ex: 'determined', sw: 0.2 }), q5 = seated(LC, 'armHip', 'hero', 'sw335', o5, -1), p5 = q5.p, cam5 = CM(p5, 340, 1.4, -0.3);
  X.shot(LC, c4b, c5, { label: '4b she takes a much bigger breath (armchair: a big yellow balloon at her lips)', cam: push(c4b, c5, ...cam5, 1.05), people: [X.who('me', p5, [[c4b - 1, 'sw335', q5.o]])], fore: [layer(LC, 'arm')] });
  // ---------- 5a [board] "Helium leaves no room for oxygen" ----------
  X.board(B.lungsBoard, c5, c5b, { label: '5a board: two lungs fill with pale-gold gas, the oxygen bar shrinks to a sliver', bg: '#141C46', diagram: false, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c5b, 540, 975, 1.05]], false) });
  // ---------- 5b "in her lungs." (living_a_party, standing behind the couch): she presses her chest, dizzy ----------
  const o6 = PS('clutchChest', { at: 0.1, ex: 'worried', sw: 0.5 }), p6 = standOn(X, LA, 'behind', 'hero', 'sw335', o6, 1), cam6 = CM(p6, 320, 1.7, 0.4);
  X.shot(LA, c5b, c6, { label: '5b in her lungs (standing behind the couch: both hands on her chest, dizzy)', cam: push(c5b, c6, ...cam6, 1.05), people: [X.who('me', p6, [[c5b - 1, 'sw335', o6]])], fore: [layer(LA, 'table')] });
  // ---------- 6a "Her eyes roll back," (kitchen_a): at the counter, her eyes close and she sways ----------
  const KA = 'kitchen_a', o7 = PS('stand', { ex: 'worried', ex2: 'asleep', exAt: 0.9, sw: 1.2 }), p7 = X.place(KA, 'counterHead', 'hero', 'sw335', o7, 0.25, -1), cam7 = CM(p7, 400, 1.3, 0);
  X.shot(KA, c6, c6b, { label: '6a her eyes roll back (kitchen counter: her eyes close, she sways)', cam: push(c6, c6b, ...cam7, 1.05), people: [X.who('me', p7, [[c6 - 1, 'sw335', o7]], { clipBelow: p7.hy + 3.4 * p7.r })], fore: [layer(KA, 'mid')] });
  // ---------- 6b "and she faints onto the floor." (living_w_party): she sways and drops onto the rug ----------
  const LW = 'living_w_party', o8 = PS('stand', { ex: 'tired', sw: 1.0 }), o8f = PS('fall', { ex: 'asleep', stay: 1, at: 0.05 }), p8 = standOn(X, LW, 'floor', 'hero', 'sw335', o8, 1), z8 = X.headZ(p8, 250), tF = w(6, 'faints') - 0.1;
  X.shot(LW, c6b, c7, { label: '6b she faints onto the floor (wide party room: she sways and drops onto the rug)', cam: X.KC(c6b, [[c6b, ...cc(p8.hx, p8.hy + 1.9 * p8.r, z8)], [tF, ...cc(p8.hx, p8.hy + 1.9 * p8.r, z8 * 1.03)], [tF + 0.5, ...cc(p8.hx, p8.hy + 2.5 * p8.r, z8 * 0.85)], [c7, ...cc(p8.hx, p8.hy + 2.5 * p8.r, z8 * 0.86)]]),
    people: [X.who('me', p8, [[c6b - 1, 'sw335', o8], [tF, 'sw335', o8f]])], fore: [layer(LW, 'table')] });
  // ---------- 7a "Her friends call 911," (kitchen_b): a friend at the table phones, scared ----------
  const KB = 'kitchen_b', o9 = PS('phoneCall', { seated: 1, furn: false, at: 0.1, ex: 'scared', sw: 0.3 }), q9 = seated(KB, 'seatHip', 'fr1', 'sw335', o9, 1), p9 = q9.p, cam9 = CM(p9, 330, 1.4, 0.2);
  X.shot(KB, c7, c7b, { label: '7a her friends call 911 (kitchen table: a friend with the phone at her ear, scared)', cam: push(c7, c7b, ...cam9, 1.05), people: [X.who('f', p9, [[c7 - 1, 'sw335', q9.o]])], fore: [layer(KB, 'mid')] });
  // ---------- 7b "and paramedics rush her to the ER." (er_adult_a): she lies in the ER bed ----------
  const EA3 = 'er_adult_a', o10 = PS('lieBed', { ex: 'tired' }), p10 = X.place(EA3, 'head', 'hero', 'sw335', o10, 0.25, 1), z10 = X.headZ(p10, 330);
  X.shot(EA3, c7b, c8, { label: '7b paramedics rush her to the ER (ER bed: she lies back, pale and tired)', cam: push(c7b, c8, ...cc(p10.hx + 0.3 * p10.r, p10.hy + 0.8 * p10.r, z10 * 0.98), 1.05),
    people: [{ ...X.who('me', p10, [[c7b - 1, 'sw335', o10]], { clipBelow: p10.hy + 1.15 * p10.r }), front: true }], fore: [layer(EA3, 'blanket'), layer(EA3, 'rails')] });
  // ---------- 8a "The doctor says fainting was the lucky outcome," (er_adult_b): the doctor beside the bed, serious ----------
  const EB = 'er_adult_b', o11 = PS('talk', { beats: [0.3, 1.1, 1.8], ex: 'focus', sw: 0.1 }), pd = X.place(EB, 'doc', 'doc', 'sw335', o11, 0.25, 1), zd = X.headZ(pd, 330);
  X.shot(EB, c8, c8b, { label: '8a the doctor says fainting was the lucky outcome (ER: the doctor beside the bed, serious)', cam: push(c8, c8b, ...cc(pd.hx + 0.5 * pd.r, pd.hy + 1.5 * pd.r, zd), 1.05),
    people: [X.who('doc', pd, [[c8 - 1, 'sw335', o11]], { clipBelow: pt(EB, 'bedEdge')[1] })], fore: [layer(EB, 'mid')] });
  // ---------- 8b "and this can be much worse." (er2_a): she sits up in the bed, shaken ----------
  const EA = 'er2_a', o12 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'worried', sw: 0.5 }), q120 = X.place(EA, 'head', 'hero', 'sw335', o12, 0.25, 1), hd = pt(EA, 'head'), p12 = X.place(EA, [hd[0] - 0.4 * q120.r, hd[1] - 1.7 * q120.r, ppm(EA, 'head')], 'hero', 'sw335', o12, 0.25, 1), z12 = X.headZ(p12, 330), cam12 = cc(p12.hx + 0.3 * p12.r, p12.hy + 1.5 * p12.r, z12);
  (SE[EA] = SE[EA] || []).push(clinicSeat(X, { p: p12, act: 'sw335', o: o12 }));
  X.shot(EA, c8b, c9, { label: '8b this can be much worse (ER bed: she sits up, shaken)', cam: push(c8b, c9, ...cam12, 1.04), people: [{ ...X.who('me', p12, [[c8b - 1, 'sw335', o12]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 9a "At school, everyone begs for the squeaky voice again." (class_b): two classmates beg with their hands together ----------
  const CB = 'class_b', oF = PS('cheer', { at: 0.1, ex: 'happy', sw: 0.3 }), oG = PS('point', { at: 0.1, ex: 'happy', sw: 0.3 }), h1 = pt(CB, 'headL'), pF = X.place(CB, 'headL', 'fr1', 'sw335', oF, 0.25, 1), pG = X.place(CB, [h1[0] + 420, h1[1], ppm(CB, 'headL')], 'fr2', 'sw335', oG, 0.25, 1);
  X.shot(CB, c9, c9b, { label: '9a everyone begs for the squeaky voice again (classroom: two classmates beg and point at her desk)', cam: push(c9, c9b, ...cc((pF.hx + pG.hx) / 2, pF.hy + 1.5 * pF.r, X.headZ(pF, 300) * 0.9), 1.04),
    people: [X.who('f1', pF, [[c9 - 1, 'sw335', oF]]), X.who('f2', pG, [[c9 - 1, 'sw335', oG]])], fore: [layer(CB, 'mid')] });
  // ---------- 9b THE PUNCHLINE "She just stares." (class_a): she sits at her desk, arms crossed, deadpan, BIG ----------
  const CA = 'class_a', o13 = PS('armsCrossed', { ex: 'flat', sw: 0.1 }), q13 = seated(CA, 'hip', 'hero', 'sw335', o13, 1), p13 = q13.p, z13 = X.headZ(p13, 400);
  X.shot(CA, c9b, END, { label: '9b PUNCHLINE: she just stares (classroom: arms crossed, deadpan, big)', cam: X.KC(c9b, [[c9b, p13.hx, p13.hy + 1.5 * p13.r, z13 * 0.94], [END, p13.hx, p13.hy + 1.4 * p13.r, z13 * 1.06]]), people: [X.who('me', p13, [[c9b - 1, 'sw335', o13]])], fore: [layer(CA, 'mid')] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['helium', 'ER', 'balloons', 'squeaky', 'bigger', 'oxygen', 'faints', '911', 'worse', 'stares'], yAt: (t) => (t >= c9b ? 1560 : 1480) });
  X.sf(w(3, 'squeaky') - 0.05, 'tick', -12); X.sf(w(5, 'oxygen') - 0.05, 'ding', -12); X.sf(tF + 0.1, 'thump', -10); X.sf(w(8, 'worse') - 0.1, 'pop', -12); X.sf(w(9, 'She') - 0.05, 'lowhit', -10);
  return X.done({ music: { t0: 0, t1: w(9, 'She') - 0.05 }, beds: [[c7b, c9, 'ward']] });
}
