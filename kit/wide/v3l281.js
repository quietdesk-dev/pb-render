// kit/wide/v3l281.js (W6h 12-20, K2): s281 "What If You Cooked in Your Hoodie". Poses ONLY from the K2 pose kit (wrappers change only the head), clean cuts (no pans, no orbits), no same pose back to back.
// Shots (hero pose): 1a kitchen2_i shocked (sleeve on fire, frame 0) | 1b kitchen2_w winceHand | 2a bed_teen_a holdUp(controller) seated | 2b bed_door clutchStomach | 3 kitchen2_b holdUp(sandwich) over the pan |
//   4a board: the fleece lights up | 4b kitchen2_e handsOnHead (flame up the arm) | 5a living_w run | 5b living_b shocked | 6a class_a teacher point at the poster | 6b board: stop / drop / roll |
//   7a living_a fall | 7b living_c getUp | 8a er2_b lieBed + nurse holdUp(gauze) | 8b board: cool + wrap | 9a bed_door dad holdUp(empty smoke alarm) | 9b bed_teen_a shrug (the punchline, hero big + the big controller card with the battery out).
// Kit gaps vs the script table: no ROLL pose (7a fall + 7b getUp, the roll itself is on the 6b board), no lean over the flame (small tilt <15 deg on the holdUp), no "pop the battery" (the card does it).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards281.js';
const ANG = ['kitchen2_i', 'kitchen2_w', 'bed_teen_a', 'bed_door', 'kitchen2_b', 'kitchen2_e', 'living_w', 'living_b', 'class_a', 'living_a', 'living_c', 'er2_b'];
const X = await S0('s281-cooked-in-hoodie-fire', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', s: 0.96 };   // a TEEN (school story): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'hoodie', top: '#2FB8E8', pants: '#2A3E7A' };
CAST.dad = { ...REAL_CAST.guyC, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, beard: 'stubble', kind: 'tee', top: '#7A5AC8', pants: '#3D4250' };   // family: his skin + hair
CAST.teach = { ...REAL_CAST.girlB, kind: 'sweater', top: '#E8704A', pants: '#3A3F5A' };
CAST.nurse = { ...REAL_CAST.nurseA };
const PS = (pose, o = {}) => ({ pose, ...o });
// sw281: a kit pose with a small head sway (head only; the arms stay the kit's) so nobody is frozen
ACTIONS.sw281 = (t, o = {}) => { const { sw = 0.2, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); return P; };
export default function spec() {
  const { w } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const JX = (p, act, o, t0, nm = 'Hd') => (t) => { const J = X.jointAt(p, act, t - t0, o, nm), d = (ACTIONS[act](t - t0, o).dx || 0) * p.f * p.sc; return [J[0] + d, J[1]]; };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const SK = HE.skin;
  // the fire on the near sleeve: follows the forearm joints of the person's pose (shot-local time t - t0)
  const fire = (p, o, t0, k, sc = 1.0) => (g, a, b, t) => { const kk = typeof k === 'function' ? k(t) : k, E = X.jointAt(p, 'sw281', t - t0, o, 'EF'), W = X.jointAt(p, 'sw281', t - t0, o, 'WF'); B.sleeveFire(g, E, W, p.r, t, kk, sc); };
  // ---- word times ----
  const c1 = w(1, 'and') - 0.05, c2 = w(2, 'late') - 0.05, c3 = w(2, 'starving') - 0.05, c4 = w(3, 'he') - 0.07, c5 = w(4, 'his') - 0.07, c5b = w(4, 'flame') + 0.15, c6 = w(5, 'he') - 0.07;
  const c7 = w(5, 'which') - 0.05, c8 = w(6, 'then') - 0.07, c9 = w(6, 'school') - 0.1 + 0.1, c10 = w(7, 'he') - 0.07, c11 = w(7, 'rolls') - 0.05, c12 = w(8, 'at') - 0.07, c13 = w(8, 'cool') - 0.05;
  const c14 = w(9, 'the') - 0.07, c15 = w(9, 'its') - 0.15;
  // ---------- V1a FRAME 0 "This guy cooked in his hoodie" (kitchen2_i): behind the island, the sleeve is on fire, he jerks back ----------
  const KI = 'kitchen2_i', hh = pt(KI, 'islandHead'), clipI = pt(KI, 'islandBack')[1] - 4, pp = ppm(KI, 'islandHead');
  const o1 = PS('shocked', { ex: 'shocked', at: 0.0 }), p1 = X.place(KI, [hh[0] - 40, hh[1] + 170, pp], 'hero', 'sw281', o1, 0.25, 1), z1 = X.headZ(p1, 340);
  X.shot(KI, 0, c1, { label: '1a he cooks, the sleeve is on fire, he jerks back (frame 0)', cam: push(0, c1, p1.hx, p1.hy + 1.1 * p1.r, z1 * 0.97, 1.05),
    people: [X.who('me', p1, [[-0.4, 'sw281', o1]], { clipBelow: clipI })], fore: [layer(KI, 'island'), fire(p1, o1, -0.4, 1, 1.0)] });
  // ---------- V1b "and caught fire. Here's what happened." (kitchen2_w wide): he shakes the burning arm ----------
  const KW = 'kitchen2_w', o2 = PS('winceHand', { ex: 'pain', at: 0.1 }), p2 = standOn(X, KW, 'counter', 'hero', 'sw281', o2, 1), z2 = X.headZ(p2, 300);
  X.shot(KW, c1, c2, { label: "1b caught fire (kitchen wide, shaking the burning arm)", cam: push(c1, c2, p2.hx, p2.hy + 1.5 * p2.r, z2 * 0.97, 1.05),
    people: [X.who('me', p2, [[c1 - 1, 'sw281', o2]])], fore: [fire(p2, o2, c1 - 1, 1, 1.0)] });
  // ---------- V2a "Late at night, he's gaming in his room," (bed_teen_a): on the bed edge, the controller in his hands ----------
  const BA = 'bed_teen_a', o3 = PS('holdUp', { prop: 'pad281', seated: 1, at: 0.05, ex: 'happy' }), q3 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw281', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 400);
  X.shot(BA, c2, c3, { label: "2a gaming in his room (bed edge, the controller)", cam: push(c2, c3, p3.hx + 0.2 * p3.r, p3.hy + 1.4 * p3.r, z3 * 0.97, 1.05), people: [X.who('me', p3, [[c2 - 1, 'sw281', q3.o]])] });
  // ---------- V2b "and he's starving." (bed_door): standing, both hands on his belly ----------
  const BD = 'bed_door', o4 = PS('clutchStomach', { ex: 'worried', at: 0.1 }), p4 = X.place(BD, 'momHead', 'hero', 'sw281', o4, 0.25, 1), z4 = X.headZ(p4, 400);
  X.shot(BD, c3, c4, { label: "2b he's starving (hands on his belly)", cam: push(c3, c4, p4.hx, p4.hy + 1.5 * p4.r, z4 * 0.97, 1.05),
    people: [{ ...X.who('me', p4, [[c3 - 1, 'sw281', o4]], { clipBelow: pt(BD, 'footTop')[1] }), hideBelow: 'FB' }], fore: [layer(BD, 'foot')] });
  // ---------- V3 "He makes a grilled cheese, leaning right over the flame." (kitchen2_b): the sandwich held over a pan on the stove ----------
  const KB = 'kitchen2_b', o5 = PS('holdUp', { prop: 'sandwich', ex: 'happy', at: 0.1, tilt: 0.14 }), p5 = standOn(X, KB, 'counter', 'hero', 'sw281', o5, 1), z5 = X.headZ(p5, 330), cl5 = pt(KB, 'counterL');
  const pan = (g, a, b, t) => { const C = X.jointAt(p5, 'sw281', t - (c4 - 1), o5, 'CF'), x = C[0] + 0.1 * p5.r, y = cl5[1] + 0.12 * p5.r, s = p5.r / 110;
    g.save(); g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(x + 8 * s, y + 18 * s, 74 * s, 16 * s, 0, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.ellipse(x, y, 76 * s, 20 * s, 0, 0, 7); g.fill(); g.fillStyle = '#6E7486'; g.beginPath(); g.ellipse(x, y - 2 * s, 68 * s, 15 * s, 0, 0, 7); g.fill(); g.fillStyle = INK; g.fillRect(x + 62 * s, y - 6 * s, 64 * s, 11 * s); g.restore();
    B.flameFx(g, x - 30 * s, y + 6 * s, 0.5 * s, t, 1); B.flameFx(g, x + 20 * s, y + 8 * s, 0.45 * s, t, 3); };
  X.shot(KB, c4, c5, { label: '3 a grilled cheese, leaning over the flame (stove)', cam: push(c4, c5, p5.hx, p5.hy + 1.45 * p5.r, z5 * 0.97, 1.06),
    people: [X.who('me', p5, [[c4 - 1, 'sw281', o5]])], fore: [pan] });
  // ---------- V4a [board] "His baggy sleeve catches," (the fleece fuzz lights up like dry grass) ----------
  X.board(B.fabricBoard, c5, c5b, { label: '4a board: the baggy sleeve catches', bg: '#5A2A18', diagram: false, o: { catch: w(4, 'catches') - c5 - 0.1, top: CAST.hero.top }, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c5b, 540, 975, 1.05]], false) });
  // ---------- V4b "and the flame races up his arm." (kitchen2_e): hands on his head, the flame climbs ----------
  const KE = 'kitchen2_e', hE = pt(KE, 'islandHead'), clipE = pt(KE, 'islandBack')[1] - 4, pE = ppm(KE, 'islandHead');
  const o6 = PS('handsOnHead', { ex: 'shocked', at: 0.1 }), p6 = X.place(KE, [hE[0] - 40, hE[1] + 170, pE], 'hero', 'sw281', o6, 0.25, 1), z6 = X.headZ(p6, 340);
  X.shot(KE, c5b, c6, { label: '4b the flame races up his arm (kitchen, hands up)', cam: push(c5b, c6, p6.hx, p6.hy + 1.1 * p6.r, z6 * 0.97, 1.05),
    people: [X.who('me', p6, [[c5b - 1, 'sw281', o6]], { clipBelow: clipE })], fore: [layer(KE, 'island'), fire(p6, o6, c5b - 1, 1, 1.15)] });
  // ---------- V5a "He panics and runs," (living_w): runs through the living room, the sleeve burning ----------
  const LW = 'living_w', R1 = PS('run', { rate: 0.35 }), T1 = c6 - 0.3, p7 = slide(standOn(X, LW, 'stand', 'hero', 'sw281', R1, 1), -20), z7 = X.headZ(p7, 330), hx7 = (t) => JX(p7, 'sw281', R1, T1)(t)[0];
  X.shot(LW, c6, c7, { label: '5a he panics and runs (living room, tracked)', cam: X.KC(c6, [[c6, hx7(c6) + 0.3 * p7.r, p7.hy + 1.9 * p7.r, z7 * 0.97], [c7, hx7(c7) + 0.3 * p7.r, p7.hy + 1.8 * p7.r, z7 * 1.04, (u) => u]]),
    people: [{ ...X.who('me', p7, [[T1, 'sw281', R1]]), yaw: 0.4 }], fore: [fire(p7, R1, T1, 1, 1.2)] });
  // ---------- V5b "which only feeds the fire more air." (living_b): behind the couch, arms flung wide, the fire grows ----------
  const LB = 'living_b', o8 = PS('shocked', { ex: 'shocked', at: 0.1 }), p8 = X.place(LB, 'behindHead', 'hero', 'sw281', o8, 0.25, 1), z8 = X.headZ(p8, 340);
  X.shot(LB, c7, c8, { label: '5b the fire grows (living room, behind the couch)', cam: push(c7, c8, p8.hx, p8.hy + 1.2 * p8.r, z8 * 0.97, 1.05),
    people: [X.who('me', p8, [[c7 - 1, 'sw281', o8]])], fore: [layer(LB, 'couch'), fire(p8, o8, c7 - 1, (t) => min(1, 0.8 + (t - c7) * 0.3), 1.5)] });
  // ---------- V6a "Then he remembers what they taught him in school:" (class_a): the teacher points at the poster ----------
  const CA = 'class_a', oT = PS('point', { ex: 'focus', at: 0.1 }), pT = X.place(CA, 'headL', 'teach', 'sw281', oT, 0.25, 1), zT = X.headZ(pT, 330), bd = pt(CA, 'board'), tPost = c8;
  const poster = (g, a, b, t) => B.posterCard(g, bd[0] + 0.15 * pT.r, bd[1] - 0.9 * pT.r, 4.4 * pT.r, 3.0 * pT.r, t - tPost - 0.15);
  X.shot(CA, c8, c9, { label: '6a what they taught him in school (the teacher points at the poster)', cam: push(c8, c9, (pT.hx + bd[0]) / 2, pT.hy + 0.6 * pT.r, zT * 0.8, 1.04),
    people: [{ ...X.who('teach', pT, [[c8 - 1, 'sw281', oT]], { clipBelow: pT.hy + 4.4 * pT.r }), yaw: -0.2 }], fore: [layer(CA, 'mid'), poster] });
  // ---------- V6b [board] "stop, drop and roll." ----------
  X.board(B.dropBoard, c9, c10, { label: '6b board: stop, drop and roll', bg: '#243A7A', diagram: false, o: { t: [w(6, 'stop') - c9 - 0.05, w(6, 'drop') - c9 - 0.05, w(6, 'roll') - c9 - 0.05] }, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 975, 1.04]], false) });
  // ---------- V7a "He hits the rug and" (living_a): drops onto the rug, the flames still burning ----------
  const LA = 'living_a', o9 = PS('fall', { ex: 'pain', at: 0.05 }), p9 = standOn(X, LA, 'floor', 'hero', 'sw281', PS('stand'), 1), z9 = X.headZ(p9, 340), tF = w(7, 'hits') - 0.05;
  X.shot(LA, c10, c11, { label: '7a he hits the rug (living room, floor)', cam: push(c10, c11, p9.hx, p9.hy + 1.2 * p9.r, z9 * 0.97, 1.04),
    people: [X.who('me', p9, [[c10 - 1, 'sw281', PS('stand', { ex: 'shocked' })], [tF, 'sw281', o9]])], fore: [fire(p9, o9, tF, (t) => (t < tF ? 1 : 1 - 0.5 * cl((t - tF) / 1.2)), 1.2)] });
  // ---------- V7b "rolls until the flames are out." (living_c): getting up as the flames die, smoke puffs ----------
  const LC = 'living_c', o10 = PS('getUp', { ex: 'worried', at: 0.1 }), p10 = standOn(X, LC, 'floor', 'hero', 'sw281', PS('stand'), -1), z10 = X.headZ(p10, 340), tOut = w(7, 'out');
  const smoke = (g, a, b, t) => { const k = cl((t - tOut + 0.2) / 0.6); if (k <= 0) return; const E = X.jointAt(p10, 'sw281', t - c11 + 1, o10, 'WF'); g.save(); for (let i = 0; i < 4; i++) { const q = ((t - tOut) * 0.8 + i * 0.25) % 1; g.globalAlpha = 0.4 * (1 - q) * k; g.fillStyle = '#C8CAD4'; g.beginPath(); g.arc(E[0] + 18 * sin(i * 2 + t * 2) * p10.r / 110, E[1] - q * 1.6 * p10.r, (0.22 + 0.25 * q) * p10.r, 0, 7); g.fill(); } g.restore(); };
  X.shot(LC, c11, c12, { label: '7b the flames go out (living room, other side, smoke)', cam: push(c11, c12, p10.hx, p10.hy + 1.2 * p10.r, z10 * 0.97, 1.04),
    people: [X.who('me', p10, [[c11 - 1, 'sw281', o10]])], fore: [fire(p10, o10, c11 - 1, (t) => max(0, 0.55 - 0.55 * cl((t - c11) / (tOut - c11))), 1.0), smoke] });
  // ---------- V8a "At the ER, nurses cool the burns" (er2_b): in the ER bed, the nurse holds up a gauze roll ----------
  const EB = 'er2_b', o11 = PS('lieBed', { ex: 'pain' }), p11 = X.place(EB, 'head', 'hero', 'sw281', o11, 0.25, 1), oN = PS('holdUp', { prop: 'gauze281', ex: 'focus', at: 0.1 }), pN = X.place(EB, 'nurse', 'nurse', 'sw281', oN, 0.25, -1);
  const zE = min(X.headZ(pN, 330), 1080 / (abs(p11.hx - pN.hx) + 3 * pN.r)), cxE = (p11.hx + pN.hx) / 2, cyE = (p11.hy + pN.hy) / 2 + 0.6 * pN.r;
  X.shot(EB, c12, c13, { label: '8a at the ER (bed, the nurse with gauze)', cam: push(c12, c13, cxE, cyE, zE, 1.04),
    people: [X.who('nurse', pN, [[c12 - 1, 'sw281', oN]], { clipBelow: pt(EB, 'bedEdge')[1] }), { ...X.who('me', p11, [[c12 - 1, 'sw281', o11]], { clipBelow: p11.hy + p11.r * 0.95 }), front: true }], fore: [layer(EB, 'mid')] });
  // ---------- V8b [board] "cool the burns and wrap his arm." (water on the red skin, then gauze) ----------
  X.board(B.armBoard, c13, c14, { label: '8b board: cool the burns, wrap his arm', bg: '#2E8FA8', diagram: false, o: { cool: 0.15, wrap: w(8, 'wrap') - c13 - 0.1, skin: SK, top: CAST.hero.top }, cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 975, 1.05]], false) });
  // ---------- V9a "The smoke alarm never beeped." (bed_door): dad holds up the empty smoke alarm, the tray open ----------
  const o12 = PS('holdUp', { prop: 'alarm281', ex: 'focus', at: 0.1 }), p12 = X.place(BD, 'dadHead', 'dad', 'sw281', o12, 0.25, -1), z12 = X.headZ(p12, 400);
  X.shot(BD, c14, c15, { label: '9a the smoke alarm never beeped (dad holds the empty alarm)', cam: push(c14, c15, p12.hx, p12.hy + 1.5 * p12.r, z12 * 0.97, 1.05),
    people: [{ ...X.who('dad', p12, [[c14 - 1, 'sw281', o12]], { clipBelow: pt(BD, 'footTop')[1] }), hideBelow: 'FB' }], fore: [layer(BD, 'foot')] });
  // ---------- V9b THE PUNCHLINE "Its battery was in his game controller." (bed_teen_a): hero big on the bed edge, the big controller card with the battery popped out ----------
  const o13 = PS('shrug', { seated: 1, ex: 'shocked', at: 0.1 }), q13 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw281', o13, 1), p13 = q13.p, z13 = X.headZ(p13, 285);
  const card = (g, a, b, t) => B.padCard(g, p13.hx - 1.95 * p13.r, p13.hy + 0.5 * p13.r, 0.52 * p13.r / 110 * 2.0, t - (w(9, 'battery') - 0.15));
  X.shot(BA, c15, END, { label: '9b PUNCHLINE: the battery was in his controller (hero big + the controller card)', cam: push(c15, END, p13.hx - 0.6 * p13.r, p13.hy + 1.4 * p13.r, z13 * 0.95, 1.03),
    people: [X.who('me', p13, [[c15 - 1, 'sw281', o13]])], fore: [card] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['hoodie', 'fire', 'gaming', 'starving', 'grilled', 'flame', 'sleeve', 'runs', 'air', 'school', 'stop', 'drop', 'roll', 'rug', 'out', 'er', 'cool', 'wrap', 'smoke', 'beeped', 'battery', 'controller'], yAt: () => 1480 });
  X.sf(w(4, 'catches') + 0.02, 'pop', -11); X.sf(w(5, 'runs') + 0.02, 'thump', -11); X.sf(w(7, 'hits') + 0.02, 'thump', -9); X.sf(w(8, 'cool') + 0.02, 'ding', -14); X.sf(w(9, 'battery') - 0.02, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c15 }, beds: [[0, c1, 'room'], [c12, c14, 'ward']] });
}
