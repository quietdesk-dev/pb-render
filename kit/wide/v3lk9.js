// kit/wide/v3lk9.js (K9 12-21 TEST, NOT for upload): pre-rendered 3D people CLIPS (kit/lib/clips.js + the clip library) over our 2D plates.
// Stand-in library v0 = K8 transparent stills (hero_turn*, scene_bed) packed by kit/lib/cliplib.py. Voice = stub k9-clip-test (the first 2 lines
// of the k5-drawn-test take, cut, no processing). ~7.3 s, 2 shots:
//   1 bed_teen_s: the hero stands on the rug (real size from the floor depth, contact shadow) holding a phone (held-prop layer at the hand anchor),
//     then cross-fades (0.3 s) into the 5-frame turnaround clip, trimmed to frames 0-2 at 4 fps, last frame held (a 3/4 -> profile turn)
//   2 bed_teen_b: he sits up in bed holding the medicine box, hips + legs BEHIND the plate's blanket layer (drawn over him) + clipBelow.
import { S0, layer, regPlate } from '../lib/short.js';
import { useClips } from '../lib/clips.js';
const ANG = ['bed_teen_s', 'bed_teen_b'];
const X = await S0('k9-clip-test', ANG);
const C = await useClips(X, ['k9s_hero_stand', 'k9s_hero_turn', 'k9s_hero_sitbox']);
const phone = (g) => { g.save(); g.fillStyle = '#1B1F2A'; g.strokeStyle = '#0B0D12'; g.lineWidth = 5; g.beginPath(); g.roundRect(-26, -84, 52, 100, 9); g.fill(); g.stroke();
  g.fillStyle = '#5FB8F0'; g.beginPath(); g.roundRect(-20, -77, 40, 80, 5); g.fill(); g.restore(); };
export default function spec() {
  const END = X.dur, T1 = X.L1(1);
  // 1: standing on the rug
  { const A = 'bed_teen_s', hero = C.person(A, { id: 'hero', at: [1010, 2520], acts: [[0, 'k9s_hero_stand', { prop: { hand: 'R', draw: phone, r: 60 } }], [1.9, 'k9s_hero_turn', { trim: [0, 2], hold: 0.15 }]], blend: 0.3 });
    const [hx, hy] = hero.headAt(0), cy = (hy + hero.at[1]) / 2 + 40;
    X.shot(A, 0, T1, { label: 'K9 1 standing clip (prop, x-fade, trim)', cam: X.KC(0, [[0, hx + 40, cy, 0.74], [T1, hx + 10, cy - 30, 0.8]]), people: [], fore: C.fore([hero]) }); }
  // 2: sitting up in bed behind the blanket
  { const B = 'bed_teen_b', hero = C.person(B, { id: 'hero', at: [1010, 1600], h: 0.5, acts: [[T1, 'k9s_hero_sitbox']], clipBelow: 2060 });
    const [hx, hy] = hero.headAt(T1);
    X.shot(B, T1, END, { label: 'K9 2 sitting clip behind the blanket', cam: X.KC(T1, [[T1, hx + 60, hy + 380, 0.86], [END, hx + 40, hy + 360, 0.92]]), people: [], fore: C.fore([hero], [layer(B, 'blanket')]) }); }
  for (const a of ANG) regPlate(a, () => {});
  X.caps({ em: ['cold', 'medicine', 'died', 'awful'] });
  return X.done({ music: { t0: 0, t1: END } });
}
