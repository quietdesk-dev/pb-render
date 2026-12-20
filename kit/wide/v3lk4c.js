// K4b 12-20 TEST spec (not a Short): lying on a couch (with / without the throw), sitting up in a bed that reads, the free hand of holdUp
// (standing + seated), standing life (weight shifts, head turns, gestures on the stressed words). s326 audio.
import { S0, pt, ppm, layer, regPlate, standOn, CAST, PL } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { couchLie } from '../lib/bed.js';
import '../lib/boards326.js';   // the box326 / box326b props
const ANG = ['living_a', 'bed_teen_b', 'bath_w', 'kitchen_c', 'er2_a'];
const X = await S0('s326-took-cold-medicine', ANG, { K4: true });
CAST.hero = { ...REAL_CAST.guyA, kind: 'hoodie', top: '#E8704A', pants: '#2F3A5A', s: 0.97 };
CAST.pal = { ...REAL_CAST.guyB, kind: 'sweater', top: '#3E7CB1' };
export default function spec() {
  const END = X.dur, dt = END / 7, cam = (p, t0, k = 1.6, px = 260, dx = 0.3) => X.KC(t0, [[t0, p.hx + dx * p.r, p.hy + k * p.r, X.headZ(p, px)], [t0 + dt, p.hx + dx * p.r, p.hy + k * p.r, X.headZ(p, px) * 1.03]]);
  const cl = couchLie(PL, 'living_a');
  // 1 + 2: lying on the couch, head on the armrest cushion (with the throw, then without)
  [[0, 1, 'hero'], [1, 0, 'pal']].forEach(([i, quilt, who]) => { const o = { pose: 'lieCouch', ex: 'tired', quilt }, p = X.place('living_a', cl.head, who, 'pose', o, 0.25, 1), t0 = i * dt;
    X.shot('living_a', t0, t0 + dt, { label: `lieCouch quilt ${quilt}`, cam: X.KC(t0, [[t0, p.hx + 2.6 * p.r, p.hy + 0.8 * p.r, X.headZ(p, 150)], [t0 + dt, p.hx + 2.6 * p.r, p.hy + 0.8 * p.r, X.headZ(p, 150) * 1.03]]),
      people: [{ ...X.who('me', p, [[-1, 'pose', o]], { clipBelow: p.hy + 0.95 * p.r }), front: true }], fore: [layer('living_a', 'table')] }); });
  // 3: sitting up in bed_teen_b at the pillow
  { const B = 'bed_teen_b', h = pt(B, 'lieHead'), c = pt(B, 'lieChest'), q = X.place(B, 'lieHead', 'hero', 'pose', { pose: 'lieBed' }, 0.25, 1), d = (c[0] - h[0]) / Math.hypot(c[0] - h[0], c[1] - h[1]), o = { pose: 'drink', seated: 1, furn: false, at: 0.4, ex: 'tired' };
    const p = X.place(B, [h[0] + d * 0.5 * q.r, h[1] - 1.7 * q.r, ppm(B, 'lieHead')], 'hero', 'pose', o, 0.25, 1), t0 = 2 * dt; X.shot(B, t0, t0 + dt, { label: 'sit up in bed_teen_b', cam: cam(p, t0, 1.6, 300), people: [X.who('me', p, [[t0 - 0.2, 'pose', o]])] }); }
  // 4: holdUp standing (the free hand at the side) + 5: holdUp seated on the couch (the free hand on its own thigh)
  { const o = { pose: 'holdUp', prop: 'box326b', at: 0.1, ex: 'focus' }, p = standOn(X, 'bath_w', 'mid', 'hero', 'pose', o, 1), t0 = 3 * dt; X.shot('bath_w', t0, t0 + dt, { label: 'holdUp standing', cam: cam(p, t0, 1.9, 220), people: [X.who('me', p, [[t0 - 1, 'pose', o]])] }); }
  { const o = { pose: 'holdUp', prop: 'box326', seated: 1, furn: false, at: 0.1, ex: 'tired' }, p = X.place('living_a', 'couchHip', 'pal', 'pose', o, 0.25, 1, { by: 'hip' }), t0 = 4 * dt;
    X.shot('living_a', t0, t0 + dt, { label: 'holdUp seated', cam: cam(p, t0, 1.6, 260), people: [X.who('me', p, [[t0 - 1, 'pose', o]])], fore: [layer('living_a', 'table')] }); }
  // 6: standing, nothing in the hands (shifts, look-asides, gestures on the stressed words) + 7: sitting up in the ER bed
  { const o = { pose: 'stand', ex: 'calm' }, p = standOn(X, 'kitchen_c', 'counter', 'pal', 'pose', o, 1), t0 = 5 * dt; X.shot('kitchen_c', t0, t0 + dt, { label: 'stand + life', cam: cam(p, t0, 2.0, 200), people: [X.who('me', p, [[t0 - 1, 'pose', o]])] }); }
  { const E = 'er2_a', o = { pose: 'sitChair', seated: 1, furn: false, at: 0.1, ex: 'calm' }, q = X.place(E, 'head', 'hero', 'pose', o, 0.25, 1), hd = pt(E, 'head'), p = X.place(E, [hd[0] - 0.4 * q.r, hd[1] - 1.7 * q.r, ppm(E, 'head')], 'hero', 'pose', o, 0.25, 1), t0 = 6 * dt;
    X.shot(E, t0, END, { label: 'sit up in the ER bed', cam: cam(p, t0, 1.5, 300), people: [X.who('me', p, [[t0 - 1, 'pose', o]])], fore: [layer(E, 'blanket'), layer(E, 'rails')] }); }
  for (const a of ANG) regPlate(a, () => {});
  X.caps({ em: ['cold', 'medicine', 'died', 'pill', 'box', 'same', 'tiny', 'stomach', 'throwing', 'liver', 'treatment', 'fine', 'warning', 'back', 'fronts'] });
  return X.done({ music: { t0: 0, t1: END } });
}
