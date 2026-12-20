// K4 negative control: the shipped s333 unchanged, only the K4 checks on (k4check)
// kit/wide/v3l333.js (W8c 12-20, K2/K3): s333 "What If You Waited Out a Storm Under a Tree". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits; slow pushes only),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. ADULT hero (guyA, hoodie: a man walking in a park); stranger = guyD (bald, beard, glasses); doctor = docA.
// Models: v3l292.js (run/fall/docExam/ER), v3l310.js, v3l315.js. Storm = steady tint + drifting clouds + scrolling rain (boards333.js), NO flashing; one steady bolt on the board.
// Shots (who: pose): 1a street_c hero armsCrossed + tree (frame 0) | 1b er2_c hero lieBed (flash) | 2a yard_c hero stand looks up, clouds roll in | 2b yard_w hero walk | 3a street_b hero handsOnHead (rain) | 3b yard_a hero run to the tree |
//   4a yard_b hero shocked (thunder) | 4b yard_c hero armsCrossed leans on the trunk | 5a board bolt | 5b street_c hero shocked + zap | 6a yard_w hero stand->fall | 6b street_a stranger phoneCall |
//   7a er_adult_b hero lieBed + doc docExam | 7b er2_a hero sitChair + burn fern | 8a er_adult_b doc talk (close) | 8b er_adult_a hero lieBed | 9a living_a hero phone (message callout) | 9b living_c_day hero holdUp BIG (punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards333.js';
const ANG = ['street_c', 'er2_c', 'yard_c', 'yard_w', 'street_b', 'yard_a', 'er2_a', 'street_a', 'er_adult_b', 'er_adult_a', 'kitchen_b', 'living_c_day'];
const X = await S0('s333-sheltered-under-a-tree', ANG, { k4check: true });
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, kind: 'hoodie', top: '#2F7FD8', pants: '#2A2E3A', s: 0.97 };   // an ADULT walking in a park: no school, no mom driving
CAST.hero = HE;
CAST.stranger = { ...REAL_CAST.guyD, kind: 'jacket', top: '#C9573A', inner: '#E9E4D8', glasses: '#2A2A30', s: 1.0 };
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
// the wrapper: only face / head (a small sway, an optional later face, an optional head tilt up)
ACTIONS.sw333 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, up = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1) - up * ss(t / 0.5); if (ex2 && t >= exAt) P.ex = ex2; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];   // keep the camera inside the plate (no black band)
  const push = (t0, t1, cam, k = 1.04) => X.KC(t0, [[t0, ...cam], [t1, cam[0], cam[1], cam[2] * k]]);
  const frame = (p, zb, hyScr, dxScr = 0) => { const z = X.headZ(p, zb); return cc(p.hx - dxScr / z, p.hy + (960 - hyScr) / z, z); };   // head at screen y = hyScr, shifted dxScr px
  const midAt = (p, R, f, T, tm, C) => slide(p, C - (ACTIONS.sw333(tm - T, R).dx || 0) * f * p.sc - p.hx);   // the walker/runner stands at C at time tm (from the pose's own dx)
  // screen-px -> plate-px overlays (anchored in the plate, so they zoom with the camera)
  const sx = (cam, s) => cam[0] + (s - 540) / cam[2], sy = (cam, s) => cam[1] + (s - 960) / cam[2];
  const tree = (cam, o) => (g) => { if (o.trunk) B.trunk333(g, sx(cam, o.trunk.x), sy(cam, o.trunk.y0), sy(cam, o.trunk.y1), o.trunk.w / cam[2]); if (o.canopy) B.canopy333(g, sx(cam, o.canopy.x), sy(cam, o.canopy.y), o.canopy.R / cam[2]); };
  const storm = (cam, o) => (g, tl, v, t) => B.stormFx333(g, cam, t, typeof o === 'function' ? o(t) : o);
  // ---- cut times (absolute seconds, on words) ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c2b = w(2, 'while') - 0.05, c3 = L0(3), c3b = w(3, 'so') - 0.04, c4 = L0(4), c4b = w(4, 'and') - 0.05, c5 = L0(5), c5b = w(5, 'and') - 0.05, c6 = L0(6), c6b = w(6, 'stranger') - 0.05,
    c7 = L0(7), c7b = w(7, 'and') - 0.05, c8 = L0(8), c8b = w(8, 'standing') - 0.05, c9 = L0(9), c9b = w(9, 'from') - 0.05, tFall = w(6, 'drops') - 0.12;
  // ---------- 1a FRAME 0 "This guy sheltered under a tree" (street_c): he stands under a big tree in the rain, arms crossed ----------
  const SC = 'street_c', o1 = PS('armsCrossed', { ex: 'worried', sw: 0.5 }), p1 = standOn(X, SC, 'walk', 'hero', 'sw333', o1, -1), cam1 = frame(p1, 330, 1020, 40);
  X.shot(SC, 0, c1, { label: '1a he sheltered under a tree (frame 0: sidewalk, a big tree beside him, rain, arms crossed)', cam: push(0, c1, cam1, 1.05),
    people: [X.who('me', p1, [[-0.6, 'sw333', o1]])],
    fore: [tree(cam1, { trunk: { x: 880, y0: 300, y1: 2200, w: 300 }, canopy: { x: 560, y: 150, R: 340 } }), storm(cam1, { dark: 0.2, rain: 1.0 })] });
  // ---------- 1b "and almost died. Here's why." (er2_c flash-forward): in the ER bed, worried ----------
  const E2 = 'er2_c', o2 = PS('lieBed', { ex: 'worried', ex2: 'pain', exAt: 1.5 }), p2 = X.place(E2, 'head', 'hero', 'sw333', o2, 0.25, 1), z2 = X.headZ(p2, 330);
  X.shot(E2, c1, c2, { label: '1b almost died (flash-forward: in the ER bed, worried)', cam: push(c1, c2, cc(p2.hx + 0.5 * p2.r, p2.hy + 0.6 * p2.r, z2 * 0.98), 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw333', o2]], { clipBelow: p2.hy + 1.15 * p2.r }), front: true }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- 2a "Dark clouds roll in" (yard_c): he looks up, dark clouds roll in over the garden ----------
  const YC = 'yard_c', o3 = PS('stand', { ex: 'worried', up: 0.25, sw: 0.1 }), p3 = standOn(X, YC, 'bed', 'hero', 'sw333', o3, 1), cam3 = frame(p3, 330, 1040, 0);
  X.shot(YC, c2, c2b, { label: '2a dark clouds roll in (garden: he looks up, dark clouds drift in over the fence)', cam: push(c2, c2b, cam3, 1.05),
    people: [X.who('me', p3, [[c2 - 1, 'sw333', o3]])], fore: [layer(YC, 'bed'), storm(cam3, (t) => ({ dark: 0.06 + 0.16 * ss((t - c2) / 1.1), clouds: (t - c2) / 1.1, rain: 0 }))] });
  // ---------- 2b "while he's walking through the park." (street_c, wide): he strolls along the tree-lined path under dark clouds ----------
  const R4 = PS('walk', { rate: 0.5, ex: 'worried', swing: 0.4, sw: 0.1 }), T4 = c2b - 0.3, p4 = midAt(standOn(X, SC, 'stroll', 'hero', 'sw333', PS('stand'), 1), R4, 1, T4, (c2b + c3) / 2, 700), z4 = X.headZ(p4, 240), cam4 = cc(700, p4.hy + 1.9 * p4.r, z4 * 0.97);
  X.shot(SC, c2b, c3, { label: '2b while he walks through the park (path wide, <= 1.5 s: he strolls past, dark clouds, a light drizzle)', cam: push(c2b, c3, cam4, 1.03),
    people: [X.who('me', p4, [[T4, 'sw333', R4]])], fore: [storm(cam4, { dark: 0.22, clouds: 1, rain: 0.35 })] });
  // ---------- 3a "Rain pours down," (street_b): both hands on his head against the rain ----------
  const SB = 'street_b', o5 = PS('shrug', { at: 0.1, ex: 'worried', sw: 0.2 }), p5 = standOn(X, SB, 'stroll', 'hero', 'sw333', o5, 1), cam5 = frame(p5, 330, 1000, 0);
  X.shot(SB, c3, c3b, { label: '3a rain pours down (sidewalk: he shrugs, palms up, heavy rain)', cam: push(c3, c3b, cam5, 1.05), people: [X.who('me', p5, [[c3 - 1, 'sw333', o5]])], fore: [storm(cam5, { dark: 0.28, clouds: 1, rain: 1.5 })] });
  // ---------- 3b "so he runs under the biggest tree." (yard_a): he runs left across the lawn to a big tree ----------
  const YA = 'yard_a', R6 = PS('run', { rate: 0.1, ex: 'worried', sw: 0.1 }), T6 = c3b - 0.3, p6 = midAt(standOn(X, YA, 'swing', 'hero', 'sw333', PS('stand'), -1), R6, -1, T6, (c3b + c4) / 2, 880), z6 = X.headZ(p6, 300), cam6 = cc(800, p6.hy + 1.9 * p6.r, z6 * 0.97);
  X.shot(YA, c3b, c4, { label: '3b so he runs under the biggest tree (he runs left toward a big tree, rain)', cam: push(c3b, c4, cam6, 1.03),
    people: [X.who('me', p6, [[T6, 'sw333', R6]])], fore: [tree(cam6, { trunk: { x: 70, y0: 150, y1: 1900, w: 250 }, canopy: { x: 300, y: 110, R: 330 } }), storm(cam6, { dark: 0.28, clouds: 1, rain: 1.3 })] });
  // ---------- 4a "Thunder cracks," (street_a): he flinches, hands spread, the big tree overhead ----------
  const SA = 'street_a', o7 = PS('shocked', { at: 0.1, ex: 'shocked', sw: 0.1 }), p7 = standOn(X, SA, 'side', 'hero', 'sw333', o7, 1), cam7 = frame(p7, 330, 1040, 200);
  X.shot(SA, c4, c4b, { label: '4a thunder cracks (sidewalk: he flinches, hands spread, the tree overhead)', cam: push(c4, c4b, cam7, 1.05),
    people: [X.who('me', p7, [[c4 - 1, 'sw333', PS('stand', { ex: 'worried' })], [w(4, 'cracks') - 0.05, 'sw333', o7]])], fore: [tree(cam7, { canopy: { x: 540, y: 110, R: 380 } }), storm(cam7, { dark: 0.3, clouds: 1, rain: 1.3 })] });
  // ---------- 4b "and he leans on the trunk to stay dry." (yard_c): he leans his back on the trunk, arms crossed ----------
  const o8 = PS('armsCrossed', { ex: 'worried', sw: 0.3, tilt: 0.14 }), p8 = slide(standOn(X, YC, 'bed', 'hero', 'sw333', o8, -1), -520), cam8 = frame(p8, 330, 1060, -30);
  X.shot(YC, c4b, c5, { label: '4b he leans on the trunk to stay dry (garden: his back on the trunk, arms crossed)', cam: push(c4b, c5, cam8, 1.05),
    people: [X.who('me', p8, [[c4b - 1, 'sw333', o8]])], fore: [layer(YC, 'bed'), tree(cam8, { trunk: { x: 840, y0: 200, y1: 2300, w: 340 }, canopy: { x: 520, y: 120, R: 360 } }), storm(cam8, { dark: 0.3, clouds: 1, rain: 1.3 })] });
  // ---------- 5a [board] "Lightning hits the tree," ----------
  X.board(B.boltBoard333, c5, c5b, { label: '5a board: a stormy night, one steady bolt hits the big tree, the power zigzags down the trunk toward the man leaning on it', bg: '#0B1030', diagram: false, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c5b, 540, 975, 1.05]], false) });
  // ---------- 5b "and the power jumps into him." (street_c, closer, facing right): a yellow zap around him ----------
  const o9 = PS('shocked', { at: 0.05, ex: 'shocked', sw: 0.1 }), p9 = standOn(X, SC, 'walk', 'hero', 'sw333', o9, 1), cam9 = frame(p9, 330, 1200, 0);
  X.shot(SC, c5b, c6, { label: '5b the power jumps into him (sidewalk close: he jolts, a steady yellow zap around his body)', cam: push(c5b, c6, cam9, 1.05),
    people: [X.who('me', p9, [[c5b - 1, 'sw333', o9]])], fore: [storm(cam9, { dark: 0.3, clouds: 1, rain: 1.3 })], });
  X.tops(c5b, c6, [(g, a, b, t) => B.zapFx333(g, p9.hx, p9.hy + 1.0 * p9.r, p9.r, t, ss((t - c5b) / 0.15))]);
  // ---------- 6a "He drops," (yard_w, wide): he sways, then falls onto the wet lawn ----------
  const YW = 'yard_w', o10 = PS('stand', { ex: 'pain', sw: 0.3 }), o10f = PS('fall', { ex: 'pain', stay: 1, at: 0.05 }), p10 = slide(standOn(X, YW, 'lawn', 'hero', 'sw333', o10, 1), -150), z10 = X.headZ(p10, 300);
  const k10 = (t, x, y, z) => cc(x, y, z);
  X.shot(YW, c6, c6b, { label: '6a he drops (lawn: he sways and falls onto the wet grass)', cam: X.KC(c6, [[c6, ...k10(0, p10.hx, p10.hy + 1.5 * p10.r, z10)], [tFall, ...k10(0, p10.hx, p10.hy + 1.5 * p10.r, z10 * 1.03)], [tFall + 0.5, ...k10(0, p10.hx, p10.hy + 2.3 * p10.r, z10 * 0.78)], [c6b, ...k10(0, p10.hx, p10.hy + 2.3 * p10.r, z10 * 0.8)]]),
    people: [X.who('me', p10, [[c6 - 1, 'sw333', o10], [tFall, 'sw333', o10f]])], fore: [storm(cc(p10.hx, p10.hy + 2.0 * p10.r, z10 * 0.85), { dark: 0.3, clouds: 1, rain: 1.2 })] });
  // ---------- 6b "and a stranger calls 911." (street_a): a stranger at the car hood, phone at his ear, rain ----------
  const o11 = PS('phoneCall', { at: 0.1, ex: 'worried', sw: 0.2 }), p11 = standOn(X, SA, 'side2', 'stranger', 'sw333', o11, 1), z11 = X.headZ(p11, 330), cam11 = cc(p11.hx, p11.hy + (960 - 1000) / z11, z11);
  X.shot(SA, c6b, c7, { label: '6b a stranger calls 911 (sidewalk: phone at his ear, rain)', cam: push(c6b, c7, cam11, 1.1), people: [X.who('stranger', p11, [[c6b - 1, 'sw333', o11], [c6b + 0.9, 'sw333', PS('talk', { beats: [0.2, 0.8], at: 0.0, ex: 'worried', sw: 0.2 })]])], fore: [storm(cam11, { dark: 0.1, clouds: 1, rain: 0.8 })] });
  // ---------- 7a "In the ER, doctors check his heart" (er_adult_b): in the bed, the doctor listens with a stethoscope ----------
  const EB = 'er_adult_b', o12 = PS('lieBed', { ex: 'worried' }), oD = PS('docExam', { ex: 'focus', ex2: 'worried', exAt: 1.5 }), pp = X.place(EB, 'head', 'hero', 'sw333', o12, 0.25, 1), pd = X.place(EB, 'doc', 'doc', 'sw333', oD, 0.25, 1);
  const zD = min(X.headZ(pd, 330), 1080 / (abs(pp.hx - pd.hx) + 3 * pd.r)), cxD = (pp.hx + pd.hx) / 2, cyD = (pp.hy + pd.hy) / 2 + 0.6 * pd.r;
  X.shot(EB, c7, c7b, { label: '7a in the ER the doctor checks his heart (ER bed: the doctor listens with a stethoscope)', cam: push(c7, c7b, cc(cxD, cyD, zD), 1.04),
    people: [X.who('doc', pd, [[c7 - 1, 'sw333', oD]], { clipBelow: pt(EB, 'bedEdge')[1] }), { ...X.who('me', pp, [[c7 - 1, 'sw333', o12]], { clipBelow: pp.hy + pp.r * 0.95 }), front: true }], fore: [layer(EB, 'mid')] });
  // ---------- 7b "and his burns." (er2_a): he sits on the bed, a red fern burn on his neck ----------
  const EA = 'er2_a', o13 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'worried', sw: 0.4 }), q130 = X.place(EA, 'head', 'hero', 'sw333', o13, 0.25, 1), hd13 = pt(EA, 'head'), p13 = X.place(EA, [hd13[0] - 0.4 * q130.r, hd13[1] - 1.7 * q130.r, ppm(EA, 'head')], 'hero', 'sw333', o13, 0.25, 1), z13 = X.headZ(p13, 330), cam13 = cc(p13.hx + 0.3 * p13.r, p13.hy + 1.4 * p13.r, z13);
  (SE[EA] = SE[EA] || []).push(clinicSeat(X, { p: p13, act: 'sw333', o: o13 }));
  X.shot(EA, c7b, c8, { label: '7b his burns (ER bed: he sits up, a red fern-shaped burn on his neck)', cam: push(c7b, c8, cam13, 1.04), people: [{ ...X.who('me', p13, [[c7b - 1, 'sw333', o13]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  X.tops(c7b, c8, [(g, a, b, t) => { const H = X.jointAt(p13, 'sw333', t - (c7b - 1), o13, 'Hd'); B.burnFx333(g, H[0], H[1], p13.rh || p13.r, p13.f, ss((t - c7b) / 0.3)); }]);
  // ---------- 8a "They say he's lucky:" (er_adult_b, close on the doctor): the doctor talks ----------
  const o14 = PS('talk', { beats: [0.3, 1.0], at: 0.1, ex: 'focus', sw: 0.2 }), p14 = X.place(EB, 'doc', 'doc', 'sw333', o14, 0.25, 1), z14 = X.headZ(p14, 330);
  X.shot(EB, c8, c8b, { label: "8a they say he's lucky (ER: close on the doctor, talking)", cam: push(c8, c8b, cc(p14.hx + 0.2 * p14.r, p14.hy + 1.5 * p14.r, z14), 1.05),
    people: [X.who('doc', p14, [[c8 - 1, 'sw333', o14]], { clipBelow: pt(EB, 'bedEdge')[1] })], fore: [layer(EB, 'mid')] });
  // ---------- 8b "standing under a tree is a top cause of lightning injuries." (er_adult_a): he lies there, staring ----------
  const EAA = 'er_adult_a', o15 = PS('lieBed', { ex: 'worried', ex2: 'sad', exAt: 1.6 }), p15 = X.place(EAA, 'head', 'hero', 'sw333', o15, 0.25, 1), z15 = X.headZ(p15, 330);
  X.shot(EAA, c8b, c9, { label: '8b standing under a tree is a top cause (ER bed: he stares at the ceiling)', cam: push(c8b, c9, cc(p15.hx + 0.5 * p15.r, p15.hy + 0.5 * p15.r, z15 * 0.98), 1.12),
    people: [{ ...X.who('me', p15, [[c8b - 1, 'sw333', o15]], { clipBelow: p15.hy + 0.95 * p15.r }), front: true }], fore: [layer(EAA, 'blanket'), layer(EAA, 'rails')] });
  // ---------- 9a "His phone buzzes: Come inside!! Storm!!" (kitchen_b): at the table, his phone lights up, a callout shows Mom's text ----------
  const KB = 'kitchen_b', o16 = PS('phone', { seated: 1, furn: false, ex: 'focus', ex2: 'flat', exAt: 1.6, at: 0.1, sw: 0.2 }), q16 = seated(KB, 'seatHip', 'hero', 'sw333', o16, 1), p16 = q16.p, z16 = X.headZ(p16, 330), cam16 = cc(p16.hx + 0.1 * p16.r, p16.hy + (960 - 1180) / z16, z16);
  X.shot(KB, c9, c9b, { label: '9a his phone buzzes (kitchen table: he looks at his phone, a callout shows Mom text: Come inside!! Storm!!)', cam: push(c9, c9b, cam16, 1.1), people: [X.who('me', p16, [[c9 - 1, 'sw333', q16.o]])],
    fore: [(g, tl, v, t) => B.msgCard333(g, cam16, t, { t0: w(9, 'inside') - 0.7, seen: null })] });
  // ---------- 9b THE PUNCHLINE "from his mom. Seen an hour ago." (living_c_day): he sits BIG in the armchair, deadpan, the phone up; the callout adds Seen 1 hour ago ----------
  const YD = 'living_c_day', o17 = PS('holdUp', { prop: 'phone', seated: 1, furn: false, at: 0.0, ex: 'flat', sw: 0.2 }), q17 = seated(YD, 'armHip', 'hero', 'sw333', o17, -1), p17 = q17.p, z17 = X.headZ(p17, 330), cam17 = cc(p17.hx, p17.hy + (960 - 1250) / z17, z17 * 0.97);
  X.shot(YD, c9b, END, { label: '9b PUNCHLINE: from his mom, Seen 1 hour ago (armchair: the hero BIG, deadpan, phone up; callout: Come inside!! Storm!! Seen 1 hour ago)', cam: push(c9b, END, cam17, 1.03),
    people: [X.who('me', p17, [[c9b - 1, 'sw333', q17.o]])], fore: [layer(YD, 'arm'), (g, tl, v, t) => B.msgCard333(g, cam17, t, { t0: c9b - 1, seen: w(9, 'seen') - 0.1, y: 1110 })] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['tree', 'died', 'clouds', 'rain', 'runs', 'biggest', 'Thunder', 'trunk', 'dry', 'Lightning', 'power', 'drops', '911', 'ER', 'heart', 'burns', 'lucky', 'lightning', 'injuries', 'buzzes', 'Come', 'inside', 'Storm', 'mom', 'Seen', 'hour'], yAt: (t) => (t >= c9b ? 330 : 1480) });
  X.sf(w(4, 'cracks') - 0.05, 'thump', -7); X.sf(w(5, 'hits') - 0.05, 'zap', -10); X.sf(tFall + 0.35, 'thump', -9); X.sf(w(9, 'buzzes') - 0.05, 'ding', -12); X.sf(w(9, 'inside') - 0.7, 'pop', -12);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c7, c8b, 'ward']] });
}
