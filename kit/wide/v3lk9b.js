// kit/wide/v3lk9b.js (K9b 12-21 TEST, NOT for upload): clip people that TRAVEL + the negative gate tests. Stand-in library v1: k9s_walk = 10 frames of the
// K8b look-A walk (rendered PNGs only), hand-measured feet / root (scratch a_walk.json); k9s_walk_plate = 30 K8b frames rendered THROUGH the bed_teen_s camera;
// k9s_hero_stand = a K8 still. Voice = stub k9-clip-test. 4 shots, all bed_teen_s:
//   1 BAKED ROOT: the walk clip's own root (metres per frame) carries him left -> right across the floor, loop on, speed 0.45 (root slows with it) -> no slide
//   2 PATH + FLIP + LOOP: a spec path right -> left, flip 'auto' (the clip faces right), frames driven by distance walked (mps) -> no slide
//   3 PLATE-LOCKED: the K8b walk-in drawn 1:1 on its own plate (no at / path)
//   4 NEGATIVES (must FAIL): 'skater' = the same walk on a path at a FIXED speed 3 (CLIP FOOT SLIDE); 'hidden' = a standing clip whose face a shelf board covers 1.7 s (FACE-HIDDEN)
import { S0, regPlate } from '../lib/short.js';
import { useClips } from '../lib/clips.js';
const A = 'bed_teen_s';
const X = await S0('k9-clip-test', [A]);
const C = await useClips(X, ['k9s_walk', 'k9s_hero_stand', 'k9s_walk_plate']);
export default function spec() {
  const END = X.dur, cam = (t0) => X.KC(t0, [[t0, 810, 1440, 0.667], [t0 + 2, 810, 1440, 0.667]]);
  const w1 = C.person(A, { id: 'walkBaked', at: [120, 2350], acts: [[0, 'k9s_walk', { speed: 0.45 }]] });
  X.shot(A, 0, 1.8, { label: 'K9b 1 baked root walk', cam: cam(0), people: [], fore: C.fore([w1]) });
  const w2 = C.person(A, { id: 'walkPath', path: [[1.8, 1450, 2350], [3.6, 400, 2350]], flip: 'auto', acts: [[1.8, 'k9s_walk']] });
  X.shot(A, 1.8, 3.6, { label: 'K9b 2 path walk, flip auto, loop, distance-driven', cam: cam(1.8), people: [], fore: C.fore([w2]) });
  const w3 = C.person(A, { id: 'walkPlate', acts: [[3.6, 'k9s_walk_plate']] });
  X.shot(A, 3.6, 5.4, { label: 'K9b 3 plate-locked K8b walk-in', cam: cam(3.6), people: [], fore: C.fore([w3]) });
  const hid = C.person(A, { id: 'hidden', at: [1330, 2250], acts: [[5.4, 'k9s_hero_stand']] }), sk = C.person(A, { id: 'skater', path: [[5.4, 200, 2480], [END, 800, 2480]], acts: [[5.4, 'k9s_walk', { speed: 3 }]] });
  const [hx, hy, hr] = hid.headAt(5.4), shelf = (g, tl, v, t) => { if (t < 5.5 || t > 7.2) return; g.save(); g.fillStyle = '#7A5230'; g.strokeStyle = '#120e18'; g.lineWidth = 8; g.fillRect(hx - 2 * hr, hy - 1.6 * hr, 4 * hr, 3.2 * hr); g.strokeRect(hx - 2 * hr, hy - 1.6 * hr, 4 * hr, 3.2 * hr); g.restore(); };
  X.shot(A, 5.4, END, { label: 'K9b 4 negatives: skater + hidden face', cam: cam(5.4), people: [], fore: C.fore([hid, sk], [shelf]) });
  regPlate(A, () => {});
  return X.done({ music: { t0: 0, t1: END } });
}
