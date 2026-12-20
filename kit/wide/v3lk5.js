// kit/wide/v3lk5.js (K5 12-20 TEST, NOT for upload): ARTIST-DRAWN people (Open Peeps, CC0, recolored: kit/lib/drawn.js) instead of the code rig,
// on our plates + engine, ~10 s, 3 shots, clean cuts. Voice = 3 lines cut from the s326 take (v3/k5-drawn-test, no processing).
//   1 bed_teen_b: the hero sits up in bed, a cold medicine box on his palm | 2 bath_w: arms crossed (feels awful) -> POSE SWAP on "so": he holds a green box
//   3 er_adult_b: he lies in the ER bed under the blanket, the doctor (white coat, different face/hair/skin) stands beside and talks.
// Shot geometry lives in kit/lib/drawn/k5shots.json (also read by kit/assets/K5-openpeeps/k5_mock.py for the local placement preview).
import { S0, layer, regPlate } from '../lib/short.js';
import { loadDrawn, drawItem, drawShape } from '../lib/drawn.js';
const SH = await loadDrawn();
const ANG = [...new Set(SH.shots.map((s) => s.plate))];
const X = await S0('k5-drawn-test', ANG);
export default function spec() {
  const END = X.dur;
  for (const [i, s] of SH.shots.entries()) {
    const t1 = i === SH.shots.length - 1 ? END : s.t1;
    const fore = s.draw.map((d) => (d.layer ? layer(s.plate, d.layer) : d.shape ? drawShape(d) : drawItem(d, s.t0)));
    X.shot(s.plate, s.t0, t1, { label: `K5 ${i + 1} ${s.plate} (drawn people)`, cam: X.KC(s.t0, s.cam.map(([t, x, y, z]) => [t, x, y, z])), people: [], fore });
  }
  for (const a of ANG) regPlate(a, () => {});   // register the plates as sets (as every spec does)
  X.caps({ em: ['cold', 'medicine', 'died', 'awful', 'another', 'doctor', 'liver'] });
  return X.done({ music: { t0: 0, t1: END } });
}
