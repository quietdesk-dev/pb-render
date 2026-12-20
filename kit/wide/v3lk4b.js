// K4 12-20 BED PLATES test (not a Short): every bed / ER bed plate geometry, lying (lieBed) then sitting up (holdCup), K4 on. s262 audio.
import { S0, pt, ppm, regPlate, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
const ANG = ['bed_adult_a', 'bed_adult_s', 'bed_door', 'bed_kid_a', 'bed_kid_b', 'bed_kid_s', 'bed_teen_a', 'bed_teen_b', 'bed_teen_s', 'er_adult_a', 'er_adult_b', 'er_alt_a', 'er_alt_b', 'er_kid_a', 'er_kid_b', 'er2_a', 'er2_b', 'er2_c', 'er2_w'];
const X = await S0('s262-skipped-water-er', ANG, { K4: true });
CAST.hero = { ...REAL_CAST.guyA, kind: 'hoodie', top: '#E8704A' };
CAST.pal = { ...REAL_CAST.guyB };
export default function spec() {
  const END = X.dur, n = ANG.length * 2, dt = END / n;
  ANG.forEach((B, i) => {
    const bed = /^bed_/.test(B), h = pt(B, bed ? 'lieHead' : 'head'), c = pt(B, bed ? 'lieChest' : 'chest'), L = Math.hypot(c[0] - h[0], c[1] - h[1]) || 1, d = [(c[0] - h[0]) / L, (c[1] - h[1]) / L];
    const who = i % 2 ? 'pal' : 'hero', oL = { pose: 'lieBed', ex: 'tired' }, oS = { pose: 'holdCup', seated: 1, furn: false, ex: 'calm' };
    const pL = X.place(B, bed ? 'lieHead' : 'head', who, 'pose', oL, 0.25, 1), r = pL.r, t0 = 2 * i * dt;
    X.shot(B, t0, t0 + dt, { label: `${B} lie`, cam: X.KC(t0, [[t0, pL.hx + d[0] * 1.6 * r, pL.hy + 1.0 * r, X.headZ(pL, 200)], [t0 + dt, pL.hx + d[0] * 1.6 * r, pL.hy + 1.0 * r, X.headZ(pL, 200)]]),
      people: [{ ...X.who('me', pL, [[-1, 'pose', oL]], { clipBelow: pL.hy + r * 0.95 }), front: true }] });
    const pS = X.place(B, [h[0] + d[0] * 0.5 * r, h[1] - 1.7 * r, ppm(B, bed ? 'lieHead' : 'head')], who, 'pose', oS, 0.25, d[0] >= 0 ? 1 : -1);
    X.shot(B, t0 + dt, t0 + 2 * dt, { label: `${B} sit up`, cam: X.KC(t0 + dt, [[t0 + dt, pS.hx + d[0] * 1.0 * r, pS.hy + 1.6 * r, X.headZ(pS, 220)], [t0 + 2 * dt, pS.hx + d[0] * 1.0 * r, pS.hy + 1.6 * r, X.headZ(pS, 220)]]),
      people: [X.who('me', pS, [[-1, 'pose', oS]])] });
  });
  for (const a of ANG) regPlate(a, () => {});
  X.caps({ em: [] });
  return X.done({ music: { t0: 0, t1: END } });
}
