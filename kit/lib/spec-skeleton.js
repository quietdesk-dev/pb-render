// kit/lib/spec-skeleton.js (U1 12-17; the s206 / s212 pattern + the 12-17 creator fixes; old skeleton: spec-skeleton.js.pre-u1). COPY to kit/wide/v3l<id>.js.
// Brief: shorts2d\HUNDRED-BUILD-BRIEF.md. A worked example: kit/wide/v3l206p.js (the U1 pilot). Shot list first: phrase | time | place / view | size | transition | learns.
// The gates (short.yml) FAIL on: SAME VIEW (one place + one main subject: consecutive views >= 45 deg apart; a zoom is the same view), CLIP (text/tag/prop
// cut by the frame or out of its box), FACE ZONE (an arm/hand/prop over the eyes), SOUND (whoosh budget, "Here's" window), VIEW PACE, FRAMING, COLOR ...
// K2 12-19: people are posed ONLY with the pose kit: [t, 'pose', { pose: 'holdCup', seated: 1 }] (list: HUNDRED-BUILD-BRIEF.md 'K2 POSE KIT'). No reach / aF / holdAt here (K2 POSE LINT).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, fitText, ACTIONS, CAST, pose } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as BX from '../lib/boards<id>.js';                       // your boards + props (the style of boards206p.js: shading, light, a real world)
const ANG = ['<place1_a>', '<place2_b>', '<orbit name from kit/lib/orbits.json>'];   // only the plates this Short uses
const X = await S0('<stub folder in v3/>', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyA, kind: 'tee', top: '#6CC24A', pants: '#2A2E5A' };   // the real look; never change skin for a gag (red flush + smoke)
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  // ---- word times (every cut sits on a word: X.w(line, 'word') - 0.05; never hand-typed seconds) ----
  const t2 = w(1, '<word of the 2nd phrase>') - 0.05, tGag = w(9, '<first word of the gag>') - 0.05;
  // ---- V1 FRAME 0 = line 1 happening, medium (head 300-470 px), a creep or push; <= 2.5 s ----
  const p1 = X.place('<place1_a>', 'head', 'hero', 'pose', { pose: '<pose>' }, 0.25, 1), z1 = X.headZ(p1, 420);
  X.shot('<place1_a>', 0, t2, { label: '1 <what happens>', cam: X.KC(0, [[0, p1.hx, p1.hy + 1.2 * p1.r, z1 * 0.97], [t2, p1.hx, p1.hy + 1.1 * p1.r, z1 * 1.05]]),
    people: [X.who('me', p1, [[-1, 'pose', { pose: '<pose>' }]])], fore: [layer('<place1_a>', 'mid')] });
  // ---- V2: ANOTHER place, or another side (>= 45 deg), or another subject; a whip on a word ----
  X.whip(t2, { dx: 150 });
  // ... X.shot(...) ...
  // ---- an ORBIT (1-2 per Short, 2-3.5 s, on a line where he DOES something): the camera travels around him (another side, no cut).
  //      He sits/stands ON the orbit pivot (couchHip2 / orbHead ...): he tracks his floor spot exactly; yawAt turns his face with the camera.
  //      It counts as 2 views (it turns >= 45 deg). The next view must be >= 45 deg from where it ENDS (or another place / subject).
  const tO0 = w(4, '<word>') - 0.05, tO1 = w(5, '<word>') - 0.05, OR = X.orbit('<orbit>', tO0, tO1), qO = seated('<orbit>', '<pivot seat point>', 'hero', 'pose', { pose: 'sitChair' }), pO = qO.p, zO = X.headZ(pO, 400);
  X.shot('<orbit>', tO0, tO1, { label: 'N orbit: <what he does>', so: OR.so, cam: X.KC(tO0, [[tO0, pO.hx, pO.hy + 1.5 * pO.r, zO * 0.97], [tO1, pO.hx, pO.hy + 1.6 * pO.r, zO * 1.02]]),
    people: [{ ...X.who('me', pO, [[tO0, 'pose', qO.o]], { clipBelow: pO.hy + 3.2 * pO.r, hideBelow: 'FB' }), yawAt: OR.yawAt }] });
  // ---- a BOARD (only where it makes sense): its own world, moving; every label through fitText(g, txt, x, y, w, h) so it fits its sign/box ----
  X.whip(L0(3), { zoom: 0.16 });
  X.board(BX.someBoard, L0(3), w(3, '<word>') - 0.05, { label: 'N board: <what it shows>', bg: '#F2706A' });
  // ---- THE GAG: an everyone-knows comparison (a pool, an ocean, a school bus), shown literally OFF the story set; hard cut, music stops, low hit ----
  X.board(BX.gagBoard, tGag, END, { label: 'gag', diagram: false, cam: X.KC(tGag, [[tGag, 540, 1000, 1.0], [END, 540, 940, 1.08]], false) });
  // ---- plates: living details + seats ----
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---- captions + sound. Put SFX where they help; X.done keeps <= 1 whoosh per 3 cuts (the biggest moves), nothing on "Here's ...", nothing stacked.
  //      The music bed (very low, ducked, own code, seeded per Short) is automatic; t1 = the gag (it stops there). ----
  X.caps({ em: ['<key words>'], yAt: () => 1400 });
  X.sf(t2 - 0.1, 'whoosh', -11); X.sf(tGag, 'lowhit', -8);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, t2, 'room']] });
}
