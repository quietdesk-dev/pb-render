// kit/wide/v3l343.js (W8a 12-20, K2/K3): s343 "What If You Shook a Vending Machine". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face/lean<=0.2 rad), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. A TEEN hero (school; guyA, no beard) ; teachers = girlD + guyC (older, gray-streaked), paramedic = guyE, doctor = docA, nurse = nurseA.
// Models: v3l315.js, v3l310.js. The vending machine is drawn (boards343.js machine343) behind the hero (people front:true). hall_b has the floor below the plate at its default scale, so hall people are placed at ppm 800-1250.
// Shots (who: pose): 1a hall_b hero stand (frame 0, rocking the machine) | 1b er2_a hero sitChair (flash-forward) | 2 board stuck snack | 3 hall_b hero stand-lean (other side, close) | 4 board tip |
//   5 hall_b hero fall (machine lies on his legs, wide) | 6 class_a 2 teachers run | 7a hall_b hero fall + teacher kneelLift (machine lifts) | 7b street_b hero crutches + paramedic walk + ambulance |
//   8a er2_a hero lieBed + doc holdUp label | 8b board warning label | 9a hosp_h nurse holdUp chips + hero crutches | 9b hosp_h hero holdUp chips BIG + the hospital machine behind (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards343.js';
const ANG = ['hall_b', 'er2_a', 'class_a', 'street_b', 'hosp_h'];
const X = await S0('s343-shook-a-vending-machine', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.97 };   // a TEEN (school): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#2F7FD8', pants: '#2A2E3A' };
CAST.t1 = { ...REAL_CAST.girlD, hairCol: '#B9B4AC', brow: '#8E8A84', age: 1, s: 1.0 };   // a teacher: older, gray hair
CAST.t2 = { ...REAL_CAST.guyC, hairCol: '#B4B0A8', brow: '#8E8A84', beard: 'stubble', beardCol: '#B4B0A8', age: 1, s: 1.04 };
CAST.medic = { ...REAL_CAST.guyE, kind: 'shirt', top: '#2E4A7A', pants: '#1F2A44' };
CAST.doc = { ...REAL_CAST.docA };
CAST.nurse = { ...REAL_CAST.nurseA };
const PS = (pose, o = {}) => ({ pose, ...o });
// the wrapper: only face / head / a small body lean (<= 0.2 rad, never a tilt of the whole standing body)
ACTIONS.sw343 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, mouth = null, rock = 0, still = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (rock) P.lean += rock * sin(t * 9.5); if (ex2 && t >= exAt) P.ex = ex2; if (mouth != null) P.mouth = mouth;
  if (!Number.isFinite(P.dx)) P.dx = (still || !['walk', 'run', 'crutches'].includes(r.pose)) ? 0 : t * 100 * (r.rate || 1); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.04) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const HB = 'hall_b', hallPos = (x, pp) => [x, 1386 - 0.13 * pp, pp], floorY = (pp) => 1386 + 1.55 * pp;   // hall_b: the head spot + the floor line for a person scaled pp px/m
  // the vending machine overlay (plate px): cx, fy = floor y, H; o as machine343
  const mach = (cx, fy, H, o = {}) => (g, a, b, t) => B.machine343(g, cx, fy, H, typeof o === 'function' ? o(t) : o);
  // ---- cut times (absolute seconds, on words) ----
  const c1 = w(1, 'almost') - 0.1, c2 = L0(2), c3 = L0(3), c4 = L0(4), c5 = L0(5), c6 = L0(6), c7 = L0(7), c7b = w(7, 'paramedics') - 0.05, c8 = L0(8), c8b = w(8, 'which') - 0.1, c9 = L0(9), c9b = w(9, 'it') - 0.1;
  // ---------- 1a FRAME 0 "This guy shook a vending machine" (hall_b): the hero beside the machine rocks it, gritted teeth ----------
  const PP1 = 1000, o1 = PS('stand', { ex: 'determined', sw: 0.3, rock: 0.1 }), p1 = X.place(HB, hallPos(650, PP1), 'hero', 'sw343', o1, 0.25, 1), z1 = X.headZ(p1, 300);
  const mx1 = p1.hx + 1.2 * p1.r + 0.5 * 1.9 * PP1 * 0.5, mH1 = 1.9 * PP1;
  X.shot(HB, 0, c1, { label: '1a he shook a vending machine (frame 0: hall, the hero stands at a vending machine and rocks it, teeth gritted)', cam: push(0, c1, (p1.hx + mx1) / 2, p1.hy + 2.6 * p1.r, min(z1, 1080 / (1.2 * p1.r + 1.0 * PP1 * 1.0 + 3 * p1.r)), 1.05),
    people: [{ ...X.who('me', p1, [[-0.5, 'sw343', o1]]), front: true }], fore: [mach(mx1, floorY(PP1), mH1, (t) => ({ sway: 0.018 * sin(t * 9.5) }))] });
  // ---------- 1b "and almost died. Here's why." (er2_a flash-forward): scared on the ER bed ----------
  const E2 = 'er2_a', o2 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'scared', sw: 0.6 }), q2 = X.place(E2, 'head', 'hero', 'sw343', o2, 0.25, 1), hd2 = pt(E2, 'head'), p2 = X.place(E2, [hd2[0] - 0.4 * q2.r, hd2[1] - 1.7 * q2.r, ppm(E2, 'head')], 'hero', 'sw343', o2, 0.25, 1), z2 = X.headZ(p2, 300);
  (SE[E2] = SE[E2] || []).push(clinicSeat(X, { p: p2, act: 'sw343', o: o2 }));
  X.shot(E2, c1, c2, { label: "1b and almost died (flash-forward: scared on the ER bed)", cam: push(c1, c2, p2.hx + 0.3 * p2.r, p2.hy + 1.5 * p2.r, z2, 1.04),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw343', o2]]), yaw: 0.3 }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- 2 [board] "His snack gets stuck, and he's out of change." ----------
  X.board(B.vendBoard343, c2, c3, { label: '2 board: a vending machine, a bag hangs stuck on its spiral', bg: '#2A2F5E', diagram: false, cam: X.KC(c2, [[c2, 540, 960, 1.0], [c3, 540, 975, 1.05]], false) });
  // ---------- 3 "So he grabs the sides and shakes it hard." (hall_b, the other side, closer): leans into the machine, rocking it ----------
  const PP3 = 1000, o3 = PS('stand', { ex: 'determined', sw: 0.2, rock: 0.18 }), p3 = X.place(HB, hallPos(900, PP3), 'hero', 'sw343', o3, 0.25, -1), z3 = X.headZ(p3, 330);
  const mx3 = p3.hx - 1.2 * p3.r - 0.5 * 1.9 * PP3 * 0.5, mH3 = 1.9 * PP3;
  X.shot(HB, c3, c4, { label: '3 he grabs the sides and shakes it hard (hall from the other side, closer: he leans into the machine, it rocks)', cam: push(c3, c4, (p3.hx + mx3) / 2, p3.hy + 2.4 * p3.r, min(z3, 1080 / (1.2 * p3.r + 0.95 * PP3 + 3 * p3.r)), 1.05),
    people: [{ ...X.who('me', p3, [[c3 - 1, 'sw343', o3]]), front: true }], fore: [mach(mx3, floorY(PP3), mH3, (t) => ({ sway: -0.03 * sin(t * 9.5) * ss((t - c3) / 0.3) }))] });
  // ---------- 4 [board] "The heavy machine starts to tip toward him." ----------
  X.board(B.tipBoard343, c4, c5, { label: '4 board: the machine tilts forward off its feet, a person in its path', bg: '#3A1A38', diagram: false, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 975, 1.05]], false) });
  // ---------- 5 "It crashes down and pins his leg to the floor." (hall_b, wide): the machine lies on his legs, he is down, shocked ----------
  const PP5 = 560, o5 = PS('stand', { ex: 'shocked', sw: 0.3 }), o5f = PS('fall', { ex: 'pain', stay: 1, at: 0.05 }), p5 = X.place(HB, hallPos(640, PP5), 'hero', 'sw343', o5, 0.25, 1), tF = w(5, 'crashes');
  const fy5 = floorY(PP5), mH5 = 1.45 * PP5, mcx5 = p5.hx + 0.2 * PP5 - 0.25 * mH5, tilt5 = (t) => ({ rot: (PI / 2) * ss((t - tF) / 0.35) });
  X.shot(HB, c5, c6, { label: '5 it crashes down and pins his leg (hall, wide: he goes down, the machine lies across his legs)', cam: X.KC(c5, [[c5, ...cc(810, fy5 - 0.7 * PP5, 0.8)], [c6, ...cc(810, fy5 - 0.7 * PP5, 0.84)]]),
    people: [{ ...X.who('me', p5, [[c5 - 1, 'sw343', o5], [tF + 0.1, 'sw343', o5f]]), front: true }], fore: [mach(mcx5, fy5, mH5, tilt5)] });
  // ---------- 6 "Teachers hear him yell and run in." (class_a): two teachers run, desks clip the legs ----------
  const CA = 'class_a', R6a = PS('run', { rate: 0.2, ex: 'worried', swing: 0.7, sw: 0.1 }), R6b = PS('run', { rate: 0.2, ex: 'shocked', swing: 0.7, sw: 0.1 });
  const p6a = slide(X.place(CA, 'head', 't1', 'sw343', R6a, 0.25, 1), -300), p6b = slide(X.place(CA, 'head', 't2', 'sw343', R6b, 0.25, 1), 260), z6 = min(X.headZ(p6a, 300), 1080 / (abs(p6b.hx - p6a.hx) + 4.2 * p6a.r));
  X.shot(CA, c6, c7, { label: '6 teachers hear him yell and run in (class: two teachers run toward the hall past the desks)', cam: push(c6, c7, (p6a.hx + p6b.hx) / 2, p6a.hy + 1.6 * p6a.r, z6 * 0.98, 1.04),
    people: [{ ...X.who('t1', p6a, [[c6 - 0.6, 'sw343', R6a]], { clipBelow: 2112 }), hideBelow: 'FB' }, { ...X.who('t2', p6b, [[c6 - 0.6, 'sw343', R6b]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid')] });
  // ---------- 7a "They lift it off," (hall_b, high wide from the other side): a teacher kneels and lifts, the machine rises off his legs ----------
  const PP7 = 560, o7 = PS('fall', { ex: 'pain', stay: 1, at: -3, sw: 0 }), o7t = PS('kneelLift', { ex: 'determined', at: 0.1, to: 30 }), p7 = X.place(HB, hallPos(640, PP7), 'hero', 'sw343', o7, 0.25, 1), p7t = X.place(HB, hallPos(1400, PP7), 't2', 'sw343', o7t, 0.25, -1), fy7 = floorY(PP7), mH7 = 1.45 * PP7, mcx7 = p7.hx + 0.2 * PP7 - 0.25 * mH7;
  const lift7 = (t) => ({ rot: (PI / 2) - 0.7 * ss((t - c7 - 0.15) / 0.8) });
  X.shot(HB, c7, c7b, { label: '7a they lift it off (hall: a teacher kneels at the end and heaves, the machine rises off his legs)', cam: X.KC(c7, [[c7, ...cc(900, fy7 - 0.9 * PP7, 0.85)], [c7b, ...cc(900, fy7 - 0.9 * PP7, 0.9)]]),
    people: [{ ...X.who('me', p7, [[c7 - 1, 'sw343', o7]]), front: true }, { ...X.who('t2', p7t, [[c7 - 0.5, 'sw343', o7t]]), front: true }], fore: [mach(mcx7, fy7, mH7, lift7)] });
  // ---------- 7b "and paramedics rush him out with a broken leg." (street_b): crutches + a paramedic beside him, an ambulance behind ----------
  const SB = 'street_b', R8 = PS('crutches', { walk: 1, rate: 0.35, hurt: 'F', ex: 'pain', sw: 0.3 }), R8m = PS('walk', { rate: 0.35, ex: 'focus', sw: 0.1 });
  const p8 = slide(standOn(X, SB, 'walk', 'hero', 'sw343', R8, 1), 90), p8m = slide(standOn(X, SB, 'walk', 'medic', 'sw343', R8m, 1), -150), z8 = X.headZ(p8, 300);
  const amb = (g) => { const x = p8.hx + 3.2 * p8.r, y = p8.y + 9 * p8.r, W = 22 * p8.r, H = 9.4 * p8.r; g.save(); g.lineJoin = 'round'; g.lineWidth = 0.25 * p8.r; g.strokeStyle = '#120e18';
    g.beginPath(); g.roundRect(x - W / 2, y - H, W, H, 0.5 * p8.r); g.fillStyle = '#F4F6FA'; g.fill(); g.stroke(); g.fillStyle = '#D8322F'; g.fillRect(x - W / 2, y - 0.45 * H, W, 0.12 * H);
    g.fillStyle = '#1E2A44'; g.beginPath(); g.roundRect(x - W / 2 + 0.6 * p8.r, y - 0.86 * H, 5 * p8.r, 2.6 * p8.r, 0.3 * p8.r); g.fill(); g.stroke();
    g.fillStyle = '#D8322F'; g.fillRect(x + 2 * p8.r, y - 0.82 * H, 1.2 * p8.r, 3.6 * p8.r); g.fillRect(x + 0.8 * p8.r, y - 0.82 * H + 1.2 * p8.r, 3.6 * p8.r, 1.2 * p8.r); g.restore(); };
  X.shot(SB, c7b, c8, { label: '7b paramedics rush him out (street: he hobbles on crutches, a paramedic beside him, an ambulance behind)', cam: push(c7b, c8, p8.hx + 0.3 * p8.r - 0.8 * p8.r, p8.hy + 2.2 * p8.r, z8 * 0.85, 1.04),
    people: [{ ...X.who('medic', p8m, [[c7b - 0.3, 'sw343', R8m]]), front: true }, { ...X.who('me', p8, [[c7b - 0.3, 'sw343', R8]]), front: true }], fore: [amb] });
  // ---------- 8a "The doctor says machines like this have killed people," (er2_a): he lies in bed, the doctor holds up the warning card ----------
  const o9 = PS('lieBed', { ex: 'worried' }), p9 = X.place(E2, 'head', 'hero', 'sw343', o9, 0.25, 1), z9 = X.headZ(p9, 300);
  const o9d = PS('holdUp', { prop: 'label343', at: 0.1, ex: 'focus', sw: 0.2 }), p9d = X.place(E2, [1250, pt(E2, 'doc')[1], ppm(E2, 'doc')], 'doc', 'sw343', o9d, 0.25, -1);
  X.shot(E2, c8, c8b, { label: '8a the doctor says machines like this have killed people (ER: he lies in bed, the doctor holds up a warning card)', cam: push(c8, c8b, (p9.hx + p9d.hx) / 2, 1500, 1.0, 1.05),
    people: [{ ...X.who('me', p9, [[c8 - 1, 'sw343', o9]], { clipBelow: p9.hy + 1.15 * p9.r }), front: true }, X.who('doc', p9d, [[c8 - 0.5, 'sw343', o9d]])], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- 8b [board] "which is why they have warning labels." ----------
  X.board(B.labelBoard343, c8b, c9, { label: '8b board: the warning sticker, a tipping machine over a person, a red bar crosses it', bg: '#1B3A6B', diagram: false, cam: X.KC(c8b, [[c8b, 540, 960, 1.0], [c9, 540, 975, 1.05]], false) });
  // ---------- 9a "A nurse hands him a bag of chips from the hospital machine." (hosp_h): the nurse holds the bag out, he stands on crutches ----------
  const HH = 'hosp_h', o10 = PS('crutches', { ex: 'flat', sw: 0.3 }), o10n = PS('holdUp', { prop: 'chips343', at: 0.1, ex: 'happy', sw: 0.2 });
  const p10 = slide(standOn(X, HH, 'push', 'hero', 'sw343', o10, 1), 520), p10n = slide(standOn(X, HH, 'push', 'nurse', 'sw343', o10n, 1), 230), z10 = min(X.headZ(p10, 300), 1080 / (abs(p10.hx - p10n.hx) + 4.4 * p10.r));
  X.shot(HH, c9, c9b, { label: '9a a nurse hands him a bag of chips (hospital hall: the nurse holds out the bag, he stands on crutches)', cam: push(c9, c9b, (p10.hx + p10n.hx) / 2, p10.hy + 1.9 * p10.r, z10 * 0.95, 1.04),
    people: [{ ...X.who('nurse', p10n, [[c9 - 0.5, 'sw343', o10n]]), front: true }, { ...X.who('me', p10, [[c9 - 0.5, 'sw343', o10]]), front: true }] });
  // ---------- 9b THE PUNCHLINE "It dropped on the first try." (hosp_h, BIG): the hero holds the chips up, deadpan; the hospital machine behind him, a bag in its tray ----------
  const o11 = PS('holdUp', { prop: 'chips343', at: 0.0, ex: 'flat', sw: 0.2 }), p11 = slide(standOn(X, HH, 'push', 'hero', 'sw343', o11, -1), 800), z11 = X.headZ(p11, 300);
  const mH = 8.6 * p11.r, mfy = p11.y + 8.3 * p11.r;   // the machine as tall as ~1.15 people
  X.shot(HH, c9b, END, { label: "9b PUNCHLINE: it dropped on the first try (hospital hall: the hero big holds the chips up, deadpan; the hospital machine behind him with a bag in its tray)", cam: X.KC(c9b, [[c9b, p11.hx - 0.5 * p11.r, p11.hy + 1.5 * p11.r, z11 * 0.97], [END, p11.hx - 0.5 * p11.r, p11.hy + 1.5 * p11.r, z11 * 1.02]]),
    people: [{ ...X.who('me', p11, [[c9b - 1, 'sw343', o11]]), front: true }], fore: [mach(p11.hx - 3.4 * p11.r, mfy, mH, { dropped: 1 })] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['shook', 'vending', 'machine', 'died', 'stuck', 'change', 'shakes', 'tip', 'crashes', 'pins', 'leg', 'run', 'lift', 'paramedics', 'broken', 'killed', 'warning', 'labels', 'chips', 'first'], yAt: (t) => (t >= c9b ? 1180 : 1480) });
  X.sf(w(4, 'tip') - 0.05, 'pop', -12); X.sf(w(5, 'crashes') - 0.05, 'thump', -9); X.sf(w(7, 'lift') - 0.05, 'pop', -12); X.sf(w(9, 'first') - 0.05, 'ding', -12);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c8, c8b, 'ward']] });
}
