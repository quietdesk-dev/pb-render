// kit/wide/v3l326L.js (L100 12-21): s326 "What If You Took Cold Medicine Wrong" on the 3D CLIP PEOPLE (kit/lib/clips.js). Script + facts: v3\s326-took-cold-medicine (new ending: the bathtub-size soup bowl).
// (v3l326.js = the shipped rig version, untouched.) NO brands, NO dose numbers. Clean cuts, a new place / pose / action every shot, frame 0 = line 1 happening.
// Shots: 1 bed_teen_b G lie_awake (two boxes on the nightstand) | 2 bath_s G drink (cup) | 3 kitchen_e G hold_up a second box | 4 board boxesBoard (boards326)
//   | 5 bath_w G clutch_stomach by the toilet | 6a car_s S drive | 6b car_ps G ride (slumped) | 7 er2_b G lie_awake + DR doc_explain (liver scan on the wall screen)
//   | 8 er2_a G sit_up_bed (IV) | 9a kitchen_b M stand, sets the bowl down | 9b kitchen_b G eat at the bathtub-size bowl, big.
import { S0, layer, regPlate, pt } from '../lib/short.js';
import { useClips } from '../lib/clips.js';
import { boxesBoard } from '../lib/boards326.js';
import * as B from '../lib/boards326L.js';
import { flush } from '../lib/boards207.js';
const ANG = ['bed_teen_b', 'bath_m', 'kitchen_e', 'bath_w', 'car_s', 'car_ps', 'er2_b', 'er2_a', 'kitchen_b', 'living_w', 'hall_b'];
const X = await S0('s326-took-cold-medicine', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const CL = { G_bend: 'g_bend_over_side', G_stand: 'g_stand_34',
  G_lie_awake: 'g_lie_awake_34_p_bed_teen_b', G_drink: 'g_drink_34', G_hold_up: 'g_hold_up_front', G_clutch_stomach: 'g_clutch_stomach_34', S_drive: 's_drive_side', G_ride: 'g_ride_34',
  DR_doc_explain: 'dr_doc_explain_34', G_sit_up_bed: 'g_sit_up_bed_front', M_stand: 'm_stand_34', G_eat: 'g_eat_34' };
HTMLImageElement.prototype.decode = async () => {};   // this page only: clips.js decodes ALL frames at boot (1.4-3.7 GB here -> EncodingError on the runner); without it frames decode when drawn
const C = await useClips(X, [...new Set(Object.values(CL))]);
const cm = (fn, id) => (g, t) => { const s = C.meta(CL[id]).pxPerM / 100; g.save(); g.scale(s, s); fn(g, t); g.restore(); };
const ss2 = (x) => { const u = max(0, min(1, x)); return u * u * (3 - 2 * u); };
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  const cc = (x, y, z0) => { const z = max(z0, 0.67); return [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z]; };
  const camOn = (P, t0, t1, hpx, o = {}) => { const [hx, hy, r] = P.headAt(t0 + 0.05), z = hpx / (2 * r), x = hx + (o.dx || 0) * r, y = hy + (o.dy ?? 1.6) * r; return X.KC(t0, [[t0, ...cc(x, y, z * 0.97)], [t1, ...cc(x, y, z * 0.97 * (o.k ?? 1.05))]]); };
  // a slow push on a world point / a punch-in at tm (two framings in one shot)
  const CU = (x, y, z, t0, t1, k = 1.05) => X.KC(t0, [[t0, ...cc(x, y, z)], [t1, ...cc(x, y, z * k)]]);
  const PUNCH = (a, b, t0, tm, t1) => X.KC(t0, [[t0, ...cc(...a)], [tm, ...cc(...a)], [tm + 0.22, ...cc(...b)], [t1, ...cc(b[0], b[1], b[2] * 1.02)]]);
  const camTwo = (P, Q, t0, t1, o = {}) => { const [ax, ay, ar] = P.headAt(t0 + 0.05), [bx, by, br] = Q.headAt(t0 + 0.05), z = min(o.zmax ?? 2, 1080 / (abs(ax - bx) + 5 * max(ar, br))), x = (ax + bx) / 2 + (o.dx || 0), y = (ay + by) / 2 + (o.dy ?? 1.8) * max(ar, br);
    return X.KC(t0, [[t0, ...cc(x, y, z * 0.97)], [t1, ...cc(x, y, z * 0.97 * (o.k ?? 1.04))]]); };
  const c2 = L0(2), c3 = L0(3), c4 = L0(4), c5 = L0(5), c6 = L0(6), c6b = w(6, 'him') - 0.05, c7 = L0(7), c8 = L0(8), c9 = L0(9), c9b = w(9, 'soup') - 0.04, c1b = w(1, 'almost') - 0.05, c3b = w(3, 'so') - 0.05, c4b = w(4, 'in') - 0.08, c5b = w(5, 'and') - 0.05, c7b = w(7, 'hurting') - 0.1, c8b = w(8, 'he') - 0.05, c9m = w(9, 'his', 1) - 0.05, tScan = c7b - 0.5;
  // ---------- 1 FRAME 0 "This guy took cold medicine" (bed_teen_b): sick in bed; two medicine boxes on the nightstand ----------
  const A1 = 'bed_teen_b', lh = pt(A1, 'lieHead'), g1 = C.person(A1, { id: 'hero', acts: [[0, CL.G_lie_awake]] });
  const sick = (P) => (g, tl, v, t) => { const [hx, hy, r] = P.headAt(t); flush(g, hx, hy, r * 1.05, 0.55); };
  X.shot(A1, 0, c1b, { label: '1 he took cold medicine (frame 0: sick in bed, two medicine boxes on the nightstand)', cam: X.KC(0, [[0, ...cc(645, 1650, 0.84)], [c1b, ...cc(645, 1650, 0.86)]]), people: [], fore: [...C.fore([g1]), sick(g1)] });
  // ---------- 2 "He's sick, so he takes a pill from one box." (bath_s): water from a cup, the blue box on the counter ----------
  const A2 = 'bath_m', g2 = C.person(A2, { id: 'hero', at: 'mirFeet', acts: [[c2, CL.G_drink, { prop: { hand: 'R', draw: cm(B.cup, 'G_drink'), r: 45 } }]] });
  X.shot(A2, c2, c3, { label: '2 he takes a pill from one box (bathroom: he swallows it with a cup of water)', cam: (() => { const [hx, hy, r] = g2.headAt(c2 + 1.3), z = 165 / r; return PUNCH([hx + 0.4 * r, hy + 1.8 * r, z], [hx + 0.5 * r, hy + 0.8 * r, z * 1.32], c2, c2 + 1.25, c3); })(), people: [], fore: C.fore([g2]) });
  X.shot(A1, c3, c3b, { label: '3a hours later he still feels awful (still in bed)', cam: CU(645, 1650, 0.84, c3, c3b, 1.03), people: [], fore: [...C.fore([g1]), sick(g1)] });
  // ---------- 3 "Hours later, he still feels awful, so he takes another kind." (kitchen_e): he holds up a different, green box ----------
  const A3 = 'kitchen_e', g3 = C.person(A3, { id: 'hero', at: [900, 2700], acts: [[c3b, CL.G_hold_up, { prop: { hand: 'R', draw: cm(B.medBox('#2FA860', 'NIGHT COLD'), 'G_hold_up'), r: 70 } }]] });
  X.shot(A3, c3b, c4, { label: '3 hours later he takes another kind (kitchen: he holds up a different, green box)', cam: camOn(g3, c3b, c4, 380, { dx: 0.5, dy: 2.2 }), people: [], fore: C.fore([g3]) });
  // ---------- 4 [board] "Both boxes hide the same medicine in tiny letters." ----------
  X.board(boxesBoard, c4, c4b, { label: '4 board: two different boxes flip to their backs, the same word glows on both', bg: '#1A2656', diagram: false, o: { flipAt: w(4, 'hide') - c4 - 0.2 }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c4b, 540, 975, 1.05]], false) });
  X.shot('kitchen_b', c4b, c5, { label: '4b in tiny letters (insert: a magnifying glass finds the word on the back of the box)', cam: CU(810, 1400, 1.0, c4b, c5, 1.06), people: [], fore: [(g, tl, v, t) => B.tinyLetters(g, 810, 1330, t - c4b)] });
  { const q = C.person('living_w', { id: 'hero', at: [700, 2150], acts: [[c5, CL.G_clutch_stomach]] }); X.shot('living_w', c5, c5b, { label: '5a by morning his stomach hurts (living room, both hands on his belly)', cam: camOn(q, c5, c5b, 320, { dx: 0.3, dy: 2.0 }), people: [], fore: C.fore([q]) }); }
  // ---------- 5 "By morning, his stomach hurts, and he can't stop throwing up." (bath_w): by the toilet, both hands on his belly ----------
  const A5 = 'bath_w', g5 = C.person(A5, { id: 'hero', at: [640, 1960], acts: [[c5b, CL.G_bend]] });
  X.shot(A5, c5b, c6, { label: "5 by morning his stomach hurts, he can't stop throwing up (by the toilet, hands on his belly)", cam: CU(980, 1500, 1.0, c5b, c6, 1.05), people: [], fore: C.fore([g5]) });
  // ---------- 6a "His sister drives" (car_s) ----------
  const s6 = C.person('car_s', { id: 'sis', at: [455, 1999, 2009], k: 0.95, acts: [[c6, CL.S_drive, { root: false }]], shadow: false });
  X.shot('car_s', c6, c6b, { label: '6a his sister drives (car: the sister at the wheel)', cam: camOn(s6, c6, c6b, 325, { dx: 3, dy: 1.6, k: 1.02 }), people: [], fore: C.fore([s6], [layer('car_s', 'console')]) });
  // ---------- 6b "him to the ER." (car_ps): he slumps in the passenger seat ----------
  const g6 = C.person('car_ps', { id: 'hero', at: [895, 1999, 2009], k: 0.95, acts: [[c6b, CL.G_ride, { root: false }]], shadow: false });
  X.shot('car_ps', c6b, c7, { label: '6b him to the ER (passenger seat, slumped against the window)', cam: camOn(g6, c6b, c7, 330, { dx: 0.6, dy: 1.5, k: 1.02 }), people: [], fore: [...C.fore([g6], [layer('car_ps', 'console')]), sick(g6)] });
  // ---------- 7 "The doctor says he took too much, and it's hurting his liver." (er2_b): in the ER bed; the doctor points at a liver scan on the wall screen ----------
  const A7 = 'er2_b', hd7 = pt(A7, 'head'), g7 = C.person(A7, { id: 'hero', at: [hd7[0] - 60, hd7[1] + 260], h: 0.6, acts: [[c7, CL.G_lie_awake]], clipBelow: 2100 }),
    d7 = C.person(A7, { id: 'doc', at: 'docFeet', acts: [[c7, CL.DR_doc_explain]] });
  const scan = (g, tl, v, t) => { const [mx, my] = pt(A7, 'monitor'); B.scanLiver(g, 790, 1010, 330, ss2((t - tScan) / 0.3), t - tScan); };
  X.shot(A7, c7b, c8, { label: "7b hurting his liver (insert: the liver scan, the sore spot pulses)", cam: CU(810, 1300, 1.15, c7b, c8, 1.08), people: [], fore: [(g, tl, v, t) => B.scanLiver(g, 810, 1300, 780, 1, t - tScan)] });
  X.shot(A7, c7, c7b, { label: "7 the doctor says he took too much, it's hurting his liver (ER: the doctor beside the bed, a liver scan pops up on the wall screen)", cam: camOn(d7, c7, c7b, 270, { dx: 1.4, dy: 2.0, k: 1.03 }), people: [], fore: [scan, ...C.fore([d7], [layer(A7, 'mid')])] });
  // ---------- 8 "After days of treatment, he is going to be fine." (er2_a): sitting up in the bed, an IV bag, feeling better ----------
  const A8 = 'er2_a', hd8 = pt(A8, 'head'), g8 = C.person(A8, { id: 'hero', at: [hd8[0] - 40, hd8[1] + 180], h: 0.6, acts: [[c8, CL.G_sit_up_bed]], clipBelow: 2300 });
  const iv = (g) => { const [ix, iy] = pt(A8, 'iv'); B.ivBag(g, ix, iy, 220); };
  { const q = C.person(A8, { id: 'hero', at: [hd8[0] - 40, hd8[1] + 180], h: 0.6, acts: [[c1b, CL.G_sit_up_bed]], clipBelow: 2300 }), s = C.person('hall_b', { id: 'hero', at: [760, 2800], acts: [[c8b, CL.G_stand]] });
    X.shot(A8, c1b, c2, { label: '1b almost died (a hospital bed, an IV)', cam: CU(640, 1760, 0.95, c1b, c2, 1.03), people: [], fore: [iv, ...C.fore([q], [layer(A8, 'blanket'), layer(A8, 'rails')])] });
    X.shot('hall_b', c8b, c9, { label: '8b he is going to be fine (on his feet, on the way out)', cam: camOn(s, c8b, c9, 360, { dx: 0.4, dy: 1.7 }), people: [], fore: C.fore([s]) }); }
  X.shot(A8, c8, c8b, { label: '8 after days of treatment he is going to be fine (sitting up in the hospital bed, an IV, smiling)', cam: X.KC(c8, [[c8, ...cc(640, 1760, 0.95)], [c8b, ...cc(640, 1760, 0.97)]]), people: [], fore: [iv, ...C.fore([g8], [layer(A8, 'blanket'), layer(A8, 'rails')])] });
  // ---------- 9a "For his next cold, his mom serves him" (kitchen_b): mom at the table, the giant bowl in front of her ----------
  const A9 = 'kitchen_b', tb = pt(A9, 'table'), bw = C.floorAt(A9, tb[0], tb[1], 0.75), bowlW = 1100, bowl = (g, tl, v, t) => B.giantBowl(g, 900, 1640, bowlW, t);
  const m9 = C.person(A9, { id: 'mom', at: [1380, 2380], flip: true, acts: [[c9, CL.M_stand]] }), g9 = C.person(A9, { id: 'hero', at: 'seatHip', acts: [[c9, CL.G_eat, { root: false, prop: { hand: 'R', draw: cm(spoon, 'G_eat'), r: 40 } }]], shadow: false });
  X.shot(A1, c9, c9m, { label: '9 his next cold (back in bed)', cam: CU(645, 1650, 0.84, c9, c9m, 1.03), people: [], fore: [...C.fore([g1]), sick(g1)] });
  X.shot(A9, c9m, c9b, { label: '9a for his next cold his mom serves him (kitchen: mom beside a soup bowl as big as a bathtub)', cam: X.KC(c9m, [[c9m, ...cc(1000, 1300, 0.74)], [c9b, ...cc(1000, 1300, 0.77)]]), people: [], fore: [...C.fore([m9]), bowl] });
  // ---------- 9b PUNCHLINE "chicken soup in a bowl the size of a bathtub." : close on him at the giant bowl, spoon up ----------
  X.shot(A9, c9b, END, { label: '9b PUNCHLINE: he sits at the bathtub-size bowl, tiny spoon up, big in frame', cam: X.KC(c9b, [[c9b, ...cc(930, 1430, 0.95)], [END, ...cc(930, 1430, 1.02)]]), people: [], fore: [...C.fore([g9]), bowl] });
  // ---- plate details: two boxes on the nightstand; the blue box on the bathroom counter ----
  regPlate('bed_teen_b', (g) => { const [lx, ly] = pt('bed_teen_b', 'lamp'), x = 860, y = 2560; for (const [dx, col, tg] of [[-110, '#2A8AE8', 'COLD'], [40, '#2FA860', 'NIGHT']]) { g.save(); g.translate(x + dx, y); g.scale(13, 13); B.medBox(col, tg)(g); g.restore(); } });
  regPlate('bath_m', (g) => { const [cx, cy] = pt('bath_m', 'shelf'); g.save(); g.translate(cx - 120, cy + 10); g.scale(5, 5); B.medBox('#2A8AE8', 'COLD RELIEF')(g); g.restore(); });
  for (const a of ANG) if (a !== 'bed_teen_b' && a !== 'bath_m') regPlate(a, () => {});
  X.caps({ em: ['cold', 'medicine', 'died', 'pill', 'box', 'another', 'same', 'tiny', 'stomach', 'throwing', 'ER', 'liver', 'fine', 'soup', 'bathtub'], yAt: (t) => (t >= c9b ? 1580 : 1480) });
  X.sf(w(2, 'pill') - 0.05, 'tick', -12); X.sf(w(4, 'same') - 0.05, 'ding', -12); X.sf(w(5, 'hurts') - 0.05, 'thump', -11); X.sf(w(9, 'bathtub') - 0.05, 'boing', -12);
  X.S.sort((a, b) => a.t0 - b.t0);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c7, c9, 'ward']] });
}
const spoon = (g) => { g.lineWidth = 0.6; g.strokeStyle = '#120e18'; g.fillStyle = '#C8CCD4'; g.beginPath(); g.roundRect(-0.5, -15, 1, 14, 0.4); g.fill(); g.stroke(); g.beginPath(); g.ellipse(0, -17, 1.8, 2.6, 0, 0, 7); g.fill(); g.stroke(); };
