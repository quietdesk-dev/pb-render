// kit/wide/v3l312.js (W7e 12-20, K2/K3): s312 "What If You Slept With Your Door Open". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, never two boards in a row. A TEEN hero; dad + mom clearly older, same skin as him. Models: v3l301.js, v3l297.js.
// Shots (who: pose): 1a bed_teen_b hero lieBed asleep (frame 0) | 1b bed_door insert: the open door | 2a bath_m hero eat (toothbrush) | 2b bed_teen_a hero sitChair | 3 living_v insert: the lamp cord sparks + flames |
//   4a kitchen_c insert: flames climb the curtain | 4b board house, smoke fills it | 5a bed_door insert: smoke pours through the open door | 5b bed_teen_b hero lieBed + smoke at the ceiling |
//   6 bed_teen_a hero clutchChest (coughing) + the alarm | 7 yard_a hero + dad + mom run | 8a street_b firefighter talk | 8b board open door vs closed door |
//   9a bed_door insert: the door swings shut | 9b living_b insert: a cat scratching at a closed door (the ending).
// Kit gaps (logged): no "shut a door" pose (the door closes on its own in 9a, hand not shown); no cat in the library (code-drawn).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards312.js';
import '../lib/boards282.js';   // registers the brush282 prop
const ANG = ['bed_teen_b', 'bed_door', 'bath_m', 'bed_teen_a', 'living_a', 'kitchen_c', 'yard_a', 'street_b', 'living_b'];
const X = await S0('s312-slept-with-door-open', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyB, hair: 'quiff', beard: null, s: 0.98 };   // a TEEN: no beard, no bald head
CAST.hero = { ...HE, kind: 'hoodie', top: '#2FA8C8', pants: '#2A2E5A' };
CAST.dad = { ...REAL_CAST.guyD, skin: HE.skin, hair: 'short', hairCol: '#B4B0A8', brow: '#8E8A84', beard: 'tash', beardCol: '#B4B0A8', glasses: undefined, age: 1, kind: 'sweater', top: '#8A5A3A', pants: '#3D4250', s: 1.08 };
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'long', age: 1, kind: 'sweater', top: '#8A5AB8', pants: '#3A3F5A', s: 1.03 };
CAST.ff = { ...REAL_CAST.guyE, kind: 'jacket', top: '#E0A020', inner: '#2A2E3A', pants: '#2A2E3A', age: 1, s: 1.06 };   // the firefighter: an adult in a yellow turnout coat
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw312 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.13) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c2b = w(2, 'door') - 0.1, c3 = L0(3), c3b = w(3, 'small') - 0.05, c4b = w(4, 'and') - 0.05, c5 = L0(5), c5b = w(5, 'smoke') - 0.05, c6 = L0(6), c7 = L0(7), c8 = L0(8), c8b = w(8, 'door') + 0.25, c9 = L0(9), c9b = w(9, 'cat') - 0.05;
  // ---------- 1a FRAME 0 "This guy slept with his door" (bed_teen_b): asleep in bed, arms above the blanket ----------
  const BB = 'bed_teen_b', o1 = PS('lieBed', { ex: 'calm' }), p1 = X.place(BB, 'lieHead', 'hero', 'sw312', o1, 0.25, 1), z1 = X.headZ(p1, 420);
  X.shot(BB, 0, c1, { label: '1a slept (bed, asleep, calm) (frame 0)', cam: push(0, c1, p1.hx + 0.5 * p1.r, p1.hy + 1.2 * p1.r, z1 * 0.95, 1.13),
    people: [{ ...X.who('me', p1, [[-1, 'sw312', o1]], { clipBelow: p1.hy + 1.5 * p1.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- 1b "and almost died. Here's why." (bed_teen_a flash-forward): he sits up on the bed edge, scared, hand on his chest ----------
  const BD = 'bed_door', BE = 'bed_teen_a', o1b = PS('sitChair', { seated: 1, furn: false, ex: 'worried', sw: 1.0 }), q1b = seated(BE, X.proj(BE, [-0.3, 0.54, -1.08]), 'hero', 'sw312', o1b, 1), p1b = q1b.p, z1b = X.headZ(p1b, 420);
  X.shot(BE, c1, c2, { label: '1b and almost died (bed edge: awake, scared)', cam: push(c1, c2, p1b.hx + 0.1 * p1b.r, p1b.hy + 1.2 * p1b.r, z1b * 0.95, 1.13), people: [X.who('me', p1b, [[c1 - 1, 'sw312', q1b.o]])], fore: [layer(BE, 'mid')] });
  // ---------- 2a "He goes to bed like always," (bath_m): brushing his teeth ----------
  const BM = 'bath_m', o2 = PS('eat', { prop: 'brush282', at: -0.5, bites: 3, ex: 'tired', sw: 1.5 }), p2 = standOn(X, BM, 'mir', 'hero', 'sw312', o2, 1), z2 = X.headZ(p2, 430);
  X.shot(BM, c2, c2b, { label: '2a he goes to bed like always (bathroom mirror: brushing his teeth)', cam: push(c2, c2b, p2.hx + 0.1 * p2.r, p2.hy + 1.2 * p2.r, z2 * 0.97, 1.13), people: [X.who('me', p2, [[c2 - 1, 'sw312', o2]])], fore: [layer(BM, 'vanity')] });
  // ---------- 2b "door wide open." (bed_door insert): the bedroom door, wide open, a warm glow ----------
  X.shot(BD, c2b, c3, { label: '2b door wide open (bed_door insert: the bedroom door wide open, glowing)', cam: X.KC(c2b, [[c2b, 817, 1340, 1.2], [c3, 817, 1330, 1.38]]), people: [], fore: [layer(BD, 'foot')] });
  // ---------- 3 "Downstairs, an old lamp cord starts a small fire." (living_a): dad dozes on the couch, the lamp cord on the coffee table sparks, then a flame ----------
  const LA = 'living_a', kS = (t) => ss((t - c3 - 0.2) / 1.7), oD = PS('sitCouch', { seated: 1, furn: false, ex: 'tired', sw: 0.6 }), qD = seated(LA, 'couchHip', 'dad', 'sw312', oD, 1), pDd = qD.p, zD = X.headZ(pDd, 330);
  X.shot(LA, c3, c3b, { label: '3 downstairs an old lamp cord starts a small fire (living room: dad dozes on the couch, the cord on the table sparks, a flame)', cam: X.KC(c3, [[c3, ...cc(930, 1560, 0.95)], [c3b, ...cc(940, 1540, 1.1)]]),
    people: [X.who('dad', pDd, [[c3 - 1, 'sw312', qD.o]])], fore: [layer(LA, 'table'), (g, a, b, t) => B.sparkCord(g, 1130, 1800, 0.8, kS(t), t)] });
  // ---------- 4a "The flames climb the curtains," (kitchen_c insert): flames creep up the orange curtain ----------
  const KC = 'kitchen_c', wn = pt(KC, 'window'), kF = (t) => ss((t - c3b) / 1.6);
  X.shot(KC, c3b, c4b, { label: '4a the flames climb the curtains (kitchen insert: flames creep up the orange curtain)', cam: X.KC(c3b, [[c3b, wn[0], wn[1] + 260, 1.1], [c4b, wn[0], wn[1] + 200, 1.3]]), people: [],
    fore: [(g, a, b, t) => B.flames(g, wn[0], wn[1] + 520, 520, 900, kF(t), t), (g, a, b, t) => B.smokePuffs(g, wn[0], wn[1] - 120, 500, 420, kF(t), t)] });
  // ---------- 4b [board] "and smoke fills the house." ----------
  X.board(B.houseBoard, c4b, c5, { label: '4b board: a house cutaway: fire downstairs, smoke fills it and climbs to the open bedroom door', bg: '#27324E', diagram: false, cam: X.KC(c4b, [[c4b, 540, 960, 1.0], [c5, 540, 975, 1.05]], false) });
  // ---------- 5a "With his door open," (bed_door insert): smoke + orange heat pour through the open doorway ----------
  const kD = (t) => ss((t - c5) / 0.7);
  X.shot(BD, c5, c5b, { label: '5a with his door open the smoke pours in (bed_door insert: smoke through the doorway, orange glow)', cam: X.KC(c5, [[c5, 817, 1560, 1.0], [c5b, 817, 1500, 1.1]]), people: [],
    fore: [layer(BD, 'foot'), (g, a, b, t) => { g.save(); g.globalAlpha = 0.5 * kD(t); g.fillStyle = '#FF7A22'; g.fillRect(458, 722, 718, 1326); g.restore(); B.smokePuffs(g, 817, 1700, 660, 1100, kD(t), t, -PI / 2 - 0.5, 16); }] });
  // ---------- 5b "the smoke and heat pour right into his room." (bed_teen_b): asleep, smoke rolls over him ----------
  const o4 = PS('lieBed', { ex: 'worried', sw: 0.5 }), p4 = X.place(BB, 'lieHead', 'hero', 'sw312', o4, 0.25, 1), z4 = X.headZ(p4, 420);
  X.shot(BB, c5b, c6, { label: '5b the smoke and heat pour into his room (bed: asleep, smoke rolling along the ceiling over him)', cam: push(c5b, c6, p4.hx + 0.2 * p4.r, p4.hy + 0.9 * p4.r, z4 * 0.92, 1.13),
    people: [{ ...X.who('me', p4, [[c5b - 1, 'sw312', o4]], { clipBelow: p4.hy + 1.5 * p4.r }), front: true }], fore: [layer(BB, 'blanket'), (g, a, b, t) => B.smokePuffs(g, p4.hx + 0.5 * p4.r, p4.hy - 2.6 * p4.r, 5 * p4.r, 2.2 * p4.r, ss((t - c5b) / 0.5), t, -0.2, 10)] });
  // ---------- 6a "The smoke alarm" (bed_teen_a insert): the alarm on the bedroom wall, ringing, a red light ----------
  const c6b = w(6, 'wakes') - 0.05;
  X.shot(BE, c6, c6b, { label: '6a the smoke alarm (bedroom insert: the alarm on the wall rings, a red light, sound arcs)', cam: X.KC(c6, [[c6, 900, 780, 1.3], [c6b, 900, 760, 1.5]]), people: [],
    fore: [layer(BE, 'mid'), (g, a, b, t) => B.alarm(g, 900, 640, 130, ss((t - c6) / 0.25), t)] });
  // ---------- 6b "wakes him up, coughing." (bed_teen_a): he sits up, a hand on his chest ----------
  const o5 = PS('clutchChest', { seated: 1, furn: false, ex: 'pain', sw: 1.4 }), q5 = seated(BE, X.proj(BE, [-0.3, 0.54, -1.08]), 'hero', 'sw312', o5, 1), p5 = q5.p, z5 = X.headZ(p5, 420);
  X.shot(BE, c6b, c7, { label: '6b wakes him up, coughing (bed edge: sits up, a hand on his chest)', cam: push(c6b, c7, p5.hx - 0.1 * p5.r, p5.hy + 1.2 * p5.r, z5 * 0.9, 1.13),
    people: [X.who('me', p5, [[c6b - 1, 'sw312', q5.o]])], fore: [layer(BE, 'mid')] });
  // ---------- 7 "He runs out the front door with his whole family." (yard_a): the three run across the lawn ----------
  const YA = 'yard_a', RT = 0.09, R1 = PS('run', { rate: RT, ex: 'scared' }), yp = (x) => [x - 2570 * RT, pt(YA, 'tblHead')[1] + 60, ppm(YA, 'tblHead')];   // x = where he is at the cut
  const p6 = X.place(YA, yp(1030), 'hero', 'sw312', R1, 0.25, 1), p6d = X.place(YA, yp(730), 'dad', 'sw312', R1, 0.25, 1), p6m = X.place(YA, yp(430), 'mom', 'sw312', R1, 0.25, 1), z6 = X.headZ(p6, 300);
  X.shot(YA, c7, c8, { label: '7 he runs out the front door with his whole family (yard: hero, dad and mom run across the lawn)', cam: X.KC(c7, [[c7, ...cc(800, p6.hy + 1.9 * p6.r, 0.68)], [c8, ...cc(800, p6.hy + 1.9 * p6.r, 0.76)]]),
    people: [X.who('mom', p6m, [[c7 - 1, 'sw312', R1]]), X.who('dad', p6d, [[c7 - 1, 'sw312', R1]]), X.who('me', p6, [[c7 - 1, 'sw312', R1]])] });
  // ---------- 8a "Firefighters say a closed bedroom door" (street_b): a firefighter talks, hands flat ----------
  const SB = 'street_b', o6 = PS('talk', { beats: [0.2, 0.8, 1.4, 2.0], ex: 'focus' }), p7 = standOn(X, SB, 'walk', 'ff', 'sw312', o6, -1), z7 = X.headZ(p7, 400);
  X.shot(SB, c8, c8b, { label: '8a firefighters say a closed bedroom door (street: a firefighter in a yellow coat talks, hands flat)', cam: push(c8, c8b, p7.hx + 0.2 * p7.r, p7.hy + 1.3 * p7.r, z7 * 0.97, 1.13), people: [X.who('ff', p7, [[c8 - 1, 'sw312', o6]])] });
  // ---------- 8b [board] "can keep a room much cooler and safer." ----------
  X.board(B.doorsBoard, c8b, c9, { label: '8b board: OPEN door (smoke, hot thermometer) vs CLOSED door (calm, cool thermometer)', bg: '#445A8A', diagram: false, cam: X.KC(c8b, [[c8b, 540, 960, 1.0], [c9, 540, 975, 1.05]], false) });
  // ---------- 9a "That night, he shuts his door." (bed_door insert): the door swings shut ----------
  const tSh = w(9, 'shuts') - 0.15, kSh = (t) => ss((t - tSh) / 0.55);
  X.shot(BD, c9, c9b, { label: '9a that night he shuts his door (bed_door insert: the door swings shut, the glow goes)', cam: X.KC(c9, [[c9, 700, 1700, 1.0], [c9b, 740, 1620, 1.14]]), people: [],
    fore: [layer(BD, 'foot'), (g, a, b, t) => B.doorShut(g, kSh(t))] });
  // ---------- 9b THE PUNCHLINE "The cat scratches at it until morning." (living_b insert): a big cat on its hind legs scratching at the shut door ----------
  const LB = 'living_b', kC = (t) => ss((t - c9b) / 0.35), D = { x: 700, y: 2350, w: 600, h: 1150 };
  X.shot(LB, c9b, END, { label: '9b PUNCHLINE: the cat scratches at the shut door until morning (big cat, big door)', cam: X.KC(c9b, [[c9b, 820, 1900, 0.92], [END, 820, 1860, 0.98]]), people: [],
    fore: [(g, a, b, t) => { B.hallDoor(g, D.x, D.y, D.w, D.h); B.scratches(g, D.x + 360, D.y - 900, D.w, 420, ss((t - c9b - 0.4) / 0.9)); B.cat(g, D.x + 300, D.y, 1.35, t, kC(t)); }] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['door', 'died', 'fire', 'flames', 'smoke', 'heat', 'alarm', 'coughing', 'runs', 'firefighters', 'closed', 'cooler', 'safer', 'shuts', 'cat'], yAt: () => 1480 });
  X.sf(w(3, 'fire') - 0.02, 'pop', -12); X.sf(w(6, 'alarm') - 0.02, 'ding', -11); X.sf(tSh + 0.3, 'thump', -9); X.sf(w(9, 'scratches') + 0.02, 'tick', -12);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c5, c8, 'room']] });
}
