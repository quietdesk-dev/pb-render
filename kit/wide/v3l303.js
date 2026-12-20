// kit/wide/v3l303.js (W7b 12-20, K2/K3): s303 "What If You Stretched Too Hard in Bed". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice. Models: v3l302.js (bed + seated bed edge), v3l289.js (family cast, boards), v3l288.js (bed_door foot layer).
// Shots (who: pose): 1a bed_teen_b hero lieBed (frame 0, stretching in bed) | 1b bed_door hero shocked (leg locked) | 2a bed_teen_a hero cheer? see below (big morning stretch) | 2b board foot points |
//   3a bed_teen_b hero lieBed (wide, gritting teeth) | 3b board calf knot | 4 kitchen_e mom shocked | 5 living_b dad holdUp(bat) | 6a board mom pulls the toes back | 6b bed_teen_a hero shrug (seated, relief) |
//   7 street_c hero walk (penguin) | 8 class_a hero point (seated) | 9a bed_teen_b dad lieBed (next morning) | 9b bed_door hero holdUp(bat) deadpan, big + AAAAH! (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards303.js';
const ANG = ['bed_teen_b', 'bed_teen_a', 'bed_door', 'kitchen_e', 'living_b', 'street_c', 'class_a'];
const X = await S0('s303-stretched-in-bed', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', s: 0.96 };   // a TEEN (school): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#3A8FE0', pants: '#2F3A5A' };
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'long', kind: 'sweater', top: '#E8704A', pants: '#3A3F5A', s: 1.02 };   // family: his skin + hair
CAST.dad = { ...REAL_CAST.guyA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'short', beard: 'stubble', kind: 'polo', top: '#2E8A6A', pants: '#3D4250', s: 1.04 };   // family
const PS = (pose, o = {}) => ({ pose, ...o });
// sw303: a kit pose with a small head sway (head only; the arms stay the kit's); sw = sway amount
ACTIONS.sw303 = (t, o = {}) => { const { sw = 0.2, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const SK = HE.skin;
  // ---- word times ----
  const c1 = w(1, 'his') - 0.05, c2 = L0(2), c2b = w(2, 'toes') - 0.05, c3 = L0(3), c3b = w(3, 'into') - 0.05, c4 = L0(4), c5 = L0(5), c6 = L0(6), c6b = w(6, 'and') - 0.05, c7 = L0(7), c8 = L0(8), c9 = L0(9), c9b = w(9, 'same') - 0.05;
  // ---------- V1a FRAME 0 "This guy stretched in bed," (bed_teen_b): in bed, shoulders + both arms above the blanket, stretching (head rolls back) ----------
  const BB = 'bed_teen_b', o1 = PS('lieBed', { ex: 'tired', sw: 1.6 }), p1 = X.place(BB, 'lieHead', 'hero', 'sw303', o1, 0.25, 1), z1 = X.headZ(p1, 420);
  X.shot(BB, 0, c1, { label: '1a he stretches in bed (frame 0: in bed, head rolling back, arms above the blanket)', cam: push(0, c1, p1.hx + 1.0 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.97, 1.06),
    people: [{ ...X.who('me', p1, [[-1, 'sw303', o1]], { clipBelow: p1.hy + 1.5 * p1.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- V1b "and his leg locked up." (bed_door): standing at the foot of the bed, jumping back, wincing ----------
  const BD = 'bed_door', ftD = pt(BD, 'footTop')[1], o2 = PS('shocked', { at: 0.1, ex: 'pain' }), p2 = X.place(BD, 'momHead', 'hero', 'sw303', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.shot(BD, c1, c2, { label: '1b and his leg locked up (at the foot of the bed: startled, wincing)', cam: push(c1, c2, p2.hx + 0.2 * p2.r, p2.hy + 1.4 * p2.r, z2 * 0.95, 1.05),
    people: [X.who('me', p2, [[c1 - 1, 'sw303', o2]], { clipBelow: ftD + 2 })], fore: [layer(BD, 'foot')] });
  // ---------- V2a "He wakes up and does a huge stretch," (bed_teen_a): sitting on the bed edge, fists up, a big stretch ----------
  const BA = 'bed_teen_a', o3 = PS('cheer', { seated: 1, furn: false, at: 0.2, ex: 'tired' }), q3 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw303', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 400);
  X.shot(BA, c2, c2b, { label: '2a he wakes up and does a huge stretch (bed edge: arms up, a big yawn)', cam: push(c2, c2b, p3.hx + 0.2 * p3.r, p3.hy + 1.6 * p3.r, z3 * 0.9, 1.06),
    people: [X.who('me', p3, [[c2 - 1, 'sw303', q3.o]])], fore: [layer(BA, 'mid')] });
  // ---------- V2b [board] "toes pointed like a ballerina." ----------
  X.board(B.footBoard, c2b, c3, { label: '2b board: the foot flexes, then points hard like a ballerina', bg: '#FFD6EA', diagram: false, o: { skin: SK }, cam: X.KC(c2b, [[c2b, 540, 960, 1.0], [c3, 540, 975, 1.05]], false) });
  // ---------- V3a "His calf muscle squeezes into" (bed_teen_b, wide): in bed, wincing, a hand-free grimace ----------
  const o4 = PS('lieBed', { ex: 'pain', sw: 0.4 }), p4 = X.place(BB, 'lieHead', 'hero', 'sw303', o4, 0.25, 1), z4 = X.headZ(p4, 280);
  X.shot(BB, c3, c3b, { label: '3a his calf muscle squeezes (bed, wide: wincing)', cam: push(c3, c3b, p4.hx + 2.4 * p4.r, p4.hy + 1.6 * p4.r, z4 * 0.97, 1.05),
    people: [{ ...X.who('me', p4, [[c3 - 1, 'sw303', o4]], { clipBelow: p4.hy + 1.5 * p4.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- V3b [board] "a rock-hard knot and won't let go." ----------
  X.board(B.calfBoard, c3b, c4, { label: "3b board: the calf muscle bunches up into a hard rock-hard knot, won't let go", bg: '#FF8A8A', diagram: false, o: { skin: SK }, cam: X.KC(c3b, [[c3b, 540, 960, 1.0], [c4, 540, 975, 1.05]], false) });
  // ---------- V4 "He screams so loud the whole house wakes up." (kitchen_e): mom at the fridge jumps ----------
  const KE = 'kitchen_e', o5 = PS('shocked', { at: 0.15, ex: 'shocked' }), p5 = X.place(KE, 'fridgeHead', 'mom', 'sw303', o5, 0.25, 1), z5 = X.headZ(p5, 380);
  X.shot(KE, c4, c5, { label: 'V4 he screams so loud the whole house wakes up (mom at the fridge jumps back)', cam: push(c4, c5, p5.hx, p5.hy + 1.3 * p5.r, z5 * 0.97, 1.06),
    people: [X.who('mom', p5, [[c4 - 1, 'sw303', o5]])] });
  // ---------- V5 "His dad runs in holding a baseball bat." (living_b): dad in the living room, the bat up, charging ----------
  const LB = 'living_b', o6 = PS('holdUp', { prop: 'bat303', at: 0.1, ex: 'determined' }), p6 = standOn(X, LB, 'behind', 'dad', 'sw303', o6, 1), z6 = X.headZ(p6, 340);
  X.shot(LB, c5, c6, { label: 'V5 his dad runs in holding a baseball bat (living room, the bat up, charging)', cam: X.KC(c5, [[c5, p6.hx + 0.3 * p6.r, p6.hy + 1.9 * p6.r, z6 * 0.8], [c6, p6.hx + 0.1 * p6.r, p6.hy + 1.5 * p6.r, z6 * 1.0]]),
    people: [X.who('dad', p6, [[c5 - 1, 'sw303', o6]])], fore: [layer(LB, 'couch')] });
  // ---------- V6a [board] "His mom pulls his toes back toward his knee," ----------
  X.board(B.pullBoard, c6, c6b, { label: '6a board: mom pulls his toes back toward his knee, the knot melts', bg: '#BFF0D2', diagram: false, o: { skin: SK }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c6b, 540, 975, 1.05]], false) });
  // ---------- V6b "and the knot lets go." (bed_teen_a): on the bed edge, a relieved shrug ----------
  const o7 = PS('shrug', { seated: 1, furn: false, at: 0.1, hold: 1.2, ex: 'happy' }), q7 = seated(BA, X.proj(BA, [0.25, 0.54, -1.08]), 'hero', 'sw303', o7, -1), p7 = q7.p, z7 = X.headZ(p7, 330);
  X.shot(BA, c6b, c7, { label: 'V6b and the knot lets go (bed edge, the other side: a relieved shrug)', cam: push(c6b, c7, p7.hx - 0.5 * p7.r, p7.hy + 1.2 * p7.r, z7 * 0.92, 1.06),
    people: [X.who('me', p7, [[c6b - 1, 'sw303', q7.o]])], fore: [layer(BA, 'mid')] });
  // ---------- V7 "All day, his calf is so sore he walks like a penguin." (street_c): a stiff, slow waddle along the sidewalk, the camera follows ----------
  const SC = 'street_c', R8 = PS('walk', { rate: 0.3, ex: 'pain', swing: 0.2 }), T8 = c7 - 0.3, p8 = (() => { const p = standOn(X, SC, 'walk', 'hero', 'pose', R8, 1); const dx = -430; p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; })(), z8 = X.headZ(p8, 330);
  const hx8 = (t) => { const J = X.jointAt(p8, 'pose', t - T8, R8, 'Hd'), d = (ACTIONS.pose(t - T8, R8).dx || 0) * p8.f * p8.sc; return J[0] + d; };
  const cx8 = (t) => max(620, min(1000, hx8(t) + 0.3 * p8.r)), kf8 = []; for (let t = c7; t < c8; t += 0.3) kf8.push([t, cx8(t), p8.hy + 1.9 * p8.r, z8 * (0.97 + 0.02 * (t - c7))]); kf8.push([c8, cx8(c8), p8.hy + 1.9 * p8.r, z8 * 1.03]);
  X.shot(SC, c7, c8, { label: 'V7 all day his calf is sore, he walks like a penguin (sidewalk, a stiff slow waddle, the camera follows)', cam: X.KC(c7, kf8),
    people: [X.who('me', p8, [[T8, 'sw303', R8]])] });
  // ---------- V8 "He tells everyone at school it was a sports injury." (class_a): at his desk, pointing at his leg, proud ----------
  const CA = 'class_a', o9 = PS('point', { seated: 1, furn: false, at: 0.15, ex: 'happy' }), q9 = seated(CA, 'hip', 'hero', 'sw303', o9, 1), p9 = q9.p, z9 = X.headZ(p9, 380);
  X.shot(CA, c8, c9, { label: 'V8 he tells everyone at school it was a sports injury (class: at his desk, proudly pointing)', cam: push(c8, c9, p9.hx + 0.3 * p9.r, p9.hy + 1.5 * p9.r, z9 * 0.97, 1.05),
    people: [{ ...X.who('me', p9, [[c8 - 1, 'sw303', q9.o]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid')] });
  // ---------- V9a "The next morning, his dad stretches in bed." (bed_teen_b): dad in the bed, arms above the blanket, stretching ----------
  const o10 = PS('lieBed', { ex: 'tired', sw: 1.4 }), p10 = X.place(BB, 'lieHead', 'dad', 'sw303', o10, 0.25, 1), z10 = X.headZ(p10, 340);
  X.shot(BB, c9, c9b, { label: 'V9a the next morning his dad stretches in bed (dad in the bed, head back, arms above the blanket)', cam: push(c9, c9b, p10.hx - 0.4 * p10.r, p10.hy + 1.5 * p10.r, z10 * 0.97, 1.05),
    people: [{ ...X.who('dad', p10, [[c9 - 1, 'sw303', o10]], { clipBelow: p10.hy + 1.5 * p10.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- V9b THE PUNCHLINE "Same scream." (bed_door): the hero at the foot of the bed, big and deadpan, the bat in hand, AAAAH! over the dad's room ----------
  const o11 = PS('holdUp', { prop: 'bat303', at: 0.1, ex: 'flat' }), p11 = X.place(BD, 'momHead', 'hero', 'sw303', o11, 0.25, -1), z11 = X.headZ(p11, 420);
  const cam9 = (t) => { const k = ss((t - c9b) / (END - c9b)), zc = z11 * 0.95 * (1 + 0.06 * k); return [p11.hx - 0.6 * p11.r, p11.hy + 1.1 * p11.r, zc]; };
  const scream = (g, a, b, t) => { const k = ss((t - c9b) / 0.15); if (k <= 0) return; const [cx, cy, zc] = cam9(t), sx = 330, sy = 380; g.save(); g.translate(cx + (sx - 540) / zc, cy + (sy - 960) / zc); g.scale(k / zc, k / zc); g.rotate(-0.08);
    g.fillStyle = '#FFFFFF'; g.strokeStyle = '#120e18'; g.lineWidth = 10; g.beginPath(); g.roundRect(-250, -90, 500, 180, 60); g.fill(); g.stroke(); g.fillStyle = '#E02A2A'; fitText(g, 'AAAAAH!', -225, -68, 450, 136); g.restore(); };
  X.shot(BD, c9b, END, { label: 'V9b PUNCHLINE: same scream (the hero at the foot of the bed, big and deadpan, the bat in his hand; AAAAAH! from the dad)', cam: X.KC(c9b, [[c9b, ...cam9(c9b)], [END, ...cam9(END)]]),
    people: [X.who('me', p11, [[c9b - 1, 'sw303', o11]], { clipBelow: ftD + 2 })], fore: [layer(BD, 'foot'), scream] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['stretched', 'locked', 'stretch', 'ballerina', 'knot', 'screams', 'bat', 'penguin', 'injury', 'scream'], yAt: () => 1480 });
  X.sf(w(3, 'knot') - 0.05, 'pop', -12); X.sf(w(4, 'screams') + 0.02, 'thump', -9); X.sf(w(6, 'lets') - 0.02, 'ding', -12); X.sf(w(9, 'same') - 0.02, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c2, c5, 'room']] });
}
