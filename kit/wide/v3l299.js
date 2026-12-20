// kit/wide/v3l299.js (W7x 12-20, K2/K3): s299 "What If You Played Video Games All Night". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. SAFETY: NO flashing / strobing anywhere (steady glows, steady screens). TEEN hero (guyA, curly, no beard);
// mom = girlA, his skin + hair but GRAY hair + older; doctor = docA (a man in a coat, clearly different). Models: v3l310.js, v3l307.js, v3l303.js, v3l305.js.
// Shots (who: pose): 1a bed_teen_a hero holdUp pad (frame 0) | 1b er2_a hero sitChair (flash-forward) | 2a living_v TV warning screen + SKIP | 2b living_w hero sitCouch (night) | 3 kitchen_e hero drink (dawn, tired) |
//   4 board calm last level | 5 living_a hero fall | 6a hall_b mom run | 6b living_w mom tieShoe (kneels) + hero fall | 7 er_adult_b hero lieBed + doc talk | 8 street_c hero walk | 9a living_v TV warning text (zoomed) | 9b bed_teen_a hero handsFace BIG + warning card.
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, quad, glow, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards299.js';
const ANG = ['bed_teen_a', 'er2_a', 'living_v', 'living_w', 'kitchen_e', 'living_a', 'hall_b', 'er_adult_b', 'street_c'];
const X = await S0('s299-gamed-all-night', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, kind: 'tee', top: '#7A5AE0', pants: '#2F3A5A', s: 0.97 };   // a TEEN (mom in the house): no beard, no bald head, no glasses
CAST.hero = HE;
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: '#B4B0A8', brow: '#8E8A84', hair: 'long', age: 1, kind: 'sweater', top: '#E8704A', pants: '#3A3F5A', s: 1.06 };   // his skin, GRAY hair: clearly older
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
ACTIONS.sw299 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, mouth = null, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; if (mouth != null) P.mouth = mouth; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.04) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c2b = w(2, 'and') - 0.05, c3 = L0(3), c4 = L0(4), c5 = L0(5), c6 = L0(6), c6b = w(6, 'rolls') - 0.1, c7 = L0(7), c8 = L0(8), c9 = L0(9), c9b = w(9, 'It') - 0.05;
  // ---------- 1a FRAME 0 "This guy played a video game" (bed_teen_a): on the bed edge, the pad in his hand, a steady screen glow ----------
  const BA = 'bed_teen_a', o1 = PS('holdUp', { prop: 'pad281', seated: 1, furn: false, at: -0.2, ex: 'determined', sw: 0.5 }), q1 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw299', o1, 1), p1 = q1.p, z1 = X.headZ(p1, 300);
  const tv = (p) => (g, tl, v, t) => glow(g, p.hx + 1.6 * p.r, p.hy + 0.6 * p.r, 3.0 * p.r, 'rgba(120,190,255,0.9)', 0.28);   // STEADY glow (no flicker)
  X.shot(BA, 0, c1, { label: '1a he played a video game (frame 0: bed edge, the pad in his hands, a steady blue screen glow)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.3 * p1.r, z1, 1.04), people: [X.who('me', p1, [[-1, 'sw299', q1.o]])], fore: [layer(BA, 'mid'), tv(p1)] });
  // ---------- 1b "and had a seizure. Here's why." (er2_a, flash-forward): he sits on the ER bed, scared and tired ----------
  const EA = 'er2_a', o2 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'scared', sw: 0.6 }), q20 = X.place(EA, 'head', 'hero', 'sw299', o2, 0.25, 1), hd2 = pt(EA, 'head'), p2 = X.place(EA, [hd2[0] - 0.4 * q20.r, hd2[1] - 1.7 * q20.r, ppm(EA, 'head')], 'hero', 'sw299', o2, 0.25, 1), z2 = X.headZ(p2, 300);
  (SE[EA] = SE[EA] || []).push(clinicSeat(X, { p: p2, act: 'sw299', o: o2 }));
  X.shot(EA, c1, c2, { label: '1b and had a seizure (flash-forward: scared on the ER bed)', cam: push(c1, c2, p2.hx + 0.3 * p2.r, p2.hy + 1.5 * p2.r, z2, 1.04), people: [{ ...X.who('me', p2, [[c1 - 1, 'sw299', o2]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 2a "He skips the boring warning screen" (living_v): the TV shows a warning screen and a SKIP button ----------
  const LV = 'living_v', TQ = quad(LV, 'tv'), tx0 = min(TQ[0][0], TQ[3][0]), ty0 = min(TQ[0][1], TQ[1][1]), tw = max(TQ[1][0], TQ[2][0]) - tx0, th = max(TQ[2][1], TQ[3][1]) - ty0;
  X.shot(LV, c2, c2b, { label: '2a he skips the boring warning screen (TV: a warning screen, the SKIP button)', cam: X.KC(c2, [[c2, tx0 + tw / 2, ty0 + th / 2 + 60, 1.0], [c2b, tx0 + tw / 2, ty0 + th / 2 + 50, 1.06]]) });
  X.key(c2, c2b, 'tv', () => [tx0, ty0, tx0 + tw, ty0 + th]);
  // ---------- 2b "and plays a new game all night." (living_w): wide, on the couch at night, the pad in hand ----------
  const LW = 'living_w', o3 = PS('sitCouch', { ex: 'determined', sw: 0.3 }), q3 = seated(LW, 'couchHip', 'hero', 'sw299', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 230);
  X.shot(LW, c2b, c3, { label: '2b plays a new game all night (living room wide: on the couch, hunched)', cam: push(c2b, c3, p3.hx + 0.3 * p3.r, p3.hy + 1.6 * p3.r, z3, 1.04), people: [X.who('me', p3, [[c2b - 1, 'sw299', q3.o]])], fore: [layer(LW, 'table')] });
  // ---------- 3 "By sunrise, he's exhausted," (kitchen_e): at the fridge at dawn, a drink, tired ----------
  const KE = 'kitchen_e', o4 = PS('drink', { prop: 'cup', at: 0.1, ex: 'tired', sw: 0.3 }), p4 = X.place(KE, 'fridgeHead', 'hero', 'sw299', o4, 0.25, 1), z4 = X.headZ(p4, 330);
  X.shot(KE, c3, c4, { label: '3 by sunrise he is exhausted (kitchen: a tired drink of water)', cam: push(c3, c4, p4.hx, p4.hy + 1.3 * p4.r, z4, 1.04), people: [X.who('me', p4, [[c3 - 1, 'sw299', o4]])] });
  // ---------- 4 [board] "The last level is full of fast, flashing lights." ----------
  X.board(B.levelBoard, c4, c5, { label: '4 board: a calm still of the last game level with steady lightning icons (NO flashing)', bg: '#24104F', diagram: false, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 975, 1.05]], false) });
  // ---------- 5 "Suddenly his body goes stiff, and he starts to shake." (living_a): he goes down beside the couch (calm camera) ----------
  const LA = 'living_a', o6 = PS('fall', { stay: 1, at: 0.4, ex: 'shocked' }), p6 = standOn(X, LA, 'stand', 'hero', 'sw299', o6, 1), z6 = X.headZ(p6, 240);
  X.shot(LA, c5, c6, { label: '5 his body goes stiff and he goes down (living room: he slumps to the floor)', cam: push(c5, c6, p6.hx, p6.hy + 2.2 * p6.r, z6, 1.03), people: [X.who('me', p6, [[c5 - 1, 'sw299', o6]])], fore: [layer(LA, 'table')] });
  // ---------- 6a "His mom hears the thump" (hall_b): mom runs down the hall, the camera follows ----------
  const HB = 'hall_b', R7 = PS('run', { rate: 0.35, ex: 'worried' }), T7 = c6 - 0.3, p7 = X.place(HB, 'head', 'mom', 'sw299', R7, 0.25, 1), z7 = X.headZ(p7, 330) * 0.95;
  const dx7 = (t) => (ACTIONS.pose(t - T7, R7).dx || 0) * p7.f * p7.sc, hx7 = (t) => X.jointAt(p7, 'sw299', t - T7, R7, 'Hd')[0] + dx7(t);
  { const sh = (810 - dx7(c6b) / 2) - p7.hx; slide(p7, sh); }
  const half7 = 540 / z7, cx7 = (t) => max(half7, min(1620 - half7, hx7(t) + 0.3 * p7.r)), kf7 = []; for (let t = c6; t < c6b; t += 0.2) kf7.push([t, cx7(t), p7.hy + 1.8 * p7.r, z7 * (0.98 + 0.02 * (t - c6))]); kf7.push([c6b, cx7(c6b), p7.hy + 1.8 * p7.r, z7 * 1.03]);
  X.shot(HB, c6, c6b, { label: '6a his mom hears the thump (hall: mom runs, worried, the camera follows)', cam: X.KC(c6, kf7), people: [X.who('mom', p7, [[T7, 'sw299', R7]])] });
  // ---------- 6b "and rolls him onto his side." (living_w): mom kneels beside him on the floor, her hands on him ----------
  const o8 = PS('fall', { stay: 1, at: -0.8, ex: 'tired' }), p8 = standOn(X, LW, 'floor', 'hero', 'sw299', o8, -1), o9 = PS('tieShoe', { at: 0.1, ex: 'worried' }), p9 = slide(standOn(X, LW, 'floor', 'mom', 'sw299', o9, 1), -2.4 * p8.r), z8 = X.headZ(p8, 250);
  X.shot(LW, c6b, c7, { label: '6b and rolls him onto his side (living room wide: mom kneels, her hands on him, he lies on the floor)', cam: push(c6b, c7, (p8.hx + p9.hx) / 2, p8.hy + 1.8 * p8.r, z8 * 0.8, 1.03), people: [X.who('mom', p9, [[c6b - 1, 'sw299', o9]]), X.who('me', p8, [[c6b - 1, 'sw299', o8]])], fore: [layer(LW, 'table')] });
  // ---------- 7 "At the ER, doctors say his brain is extra sensitive..." (er_adult_b): lying in bed, the doctor beside him explaining ----------
  const EB = 'er_adult_b', o10 = PS('lieBed', { ex: 'worried', sw: 0.3 }), oD = PS('talk', { beats: [0.5, 1.4, 2.4, 3.4], ex: 'focus' }), p10 = X.place(EB, 'head', 'hero', 'sw299', o10, 0.25, 1), pD = X.place(EB, 'doc', 'doc', 'sw299', oD, 0.25, 1), z10 = X.headZ(pD, 330), cx10 = (p10.hx + pD.hx) / 2;
  X.shot(EB, c7, c8, { label: '7 at the ER doctors explain (er: he lies in bed, the doctor beside him talking)', cam: push(c7, c8, cx10, (p10.hy + pD.hy) / 2 + 0.6 * p10.r, min(z10, 1080 / (abs(p10.hx - pD.hx) + 4 * p10.r)), 1.04),
    people: [{ ...X.who('me', p10, [[c7 - 1, 'sw299', o10]], { clipBelow: p10.hy + 1.15 * p10.r }), front: true }, X.who('doc', pD, [[c7 - 1, 'sw299', oD]], { clipBelow: pt(EB, 'bedEdge')[1] })] });
  // ---------- 8 "He'd never had a seizure before, so nobody knew." (street_c): he walks out of the hospital, tired ----------
  const SC = 'street_c', R11 = PS('walk', { rate: 0.4, ex: 'tired', swing: 0.3, sw: 0.1 }), T11 = c8 - 0.3, p11 = standOn(X, SC, 'walk', 'hero', 'sw299', R11, 1), z11 = X.headZ(p11, 300);
  X.shot(SC, c8, c9, { label: '8 he never had a seizure before so nobody knew (street: he walks out of the hospital, tired)', cam: push(c8, c9, p11.hx, p11.hy + 1.9 * p11.r, z11, 1.03), people: [X.who('me', p11, [[T11, 'sw299', R11]])] });
  // ---------- 9a "That screen he always skips?" (living_v): the SAME TV, now close on the warning text ----------
  X.shot(LV, c9, c9b, { label: '9a that screen he always skips (TV, close: the warning text)', so: { warn: 1 }, cam: X.KC(c9, [[c9, tx0 + tw / 2, ty0 + th / 2 + 20, 1.7], [c9b, tx0 + tw / 2, ty0 + th / 2 + 20, 1.85]]) });
  X.key(c9, c9b, 'tv', () => [tx0, ty0, tx0 + tw, ty0 + th]);
  // ---------- 9b THE PUNCHLINE "It was a seizure warning." (bed_teen_a): back on the bed edge, hands on his cheeks, BIG, a steady warning card beside him ----------
  const o12 = PS('handsFace', { seated: 1, furn: false, at: 0.15, ex: 'shocked', sw: 0.4 }), q12 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw299', o12, -1), p12 = q12.p, z12 = X.headZ(p12, 300), cam12 = cc(p12.hx, p12.hy + 1.2 * p12.r, z12);
  X.shot(BA, c9b, END, { label: '9b PUNCHLINE: it was a seizure warning (bed edge, other side, BIG: hands on his cheeks; a steady SEIZURE WARNING card beside him)', cam: push(c9b, END, cam12[0], cam12[1], cam12[2], 1.03), people: [X.who('me', p12, [[c9b - 1, 'sw299', q12.o]])],
    fore: [layer(BA, 'mid'), (g, tl, v, t) => B.warnCard(g, p12.hx + 3.3 * p12.r * -1 * p12.f, p12.hy - 0.2 * p12.r, p12.r * 1.6, ss((t - c9b - 0.1) / 0.25))] });
  const LVt = (g, tl, v, so, t) => B.warnScreen(g, tx0, ty0, tw, th, t, so.warn ? 'text' : 'skip'); regPlate(LV, LVt);
  for (const a of ANG) if (a !== LV) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['video', 'game', 'seizure', 'warning', 'night', 'exhausted', 'flashing', 'stiff', 'shake', 'thump', 'ER', 'sensitive', 'skips'], yAt: (t) => (t >= c9b ? 1560 : 1480) });
  X.sf(w(5, 'Suddenly'), 'thump', -11); X.sf(w(6, 'thump'), 'thump', -12); X.sf(w(9, 'seizure'), 'ding', -12);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c7, c8, 'room']] });
}
