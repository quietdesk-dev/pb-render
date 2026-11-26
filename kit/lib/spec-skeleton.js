// kit/lib/spec-skeleton.js: COPY to kit/wide/v3l<id>.js (the cloud workflow loads specs from kit/wide). Read kit/lib/SHORT-TEMPLATE.md first.
// <id> "<Title>" (HYBRID D library build, <date>). Journey: <one line>. Continuity: <time of day, what only grows>.
// PICTURE PACE (creator rule, gate tools/picture_pace.py): one new picture per spoken PHRASE (1.5-2.5 s), max 3 s per picture (never > 4),
// the first picture changes by ~2.5 s, no A-B-A, ~10+ pictures per 30 s, at least ~4 places/sets. Write the per-phrase shot list FIRST:
//   phrase | t | picture (set_angle or board) | what changes | transition in
import { S0, ss, cl, lerp, clockFace, erLook, glow, contact, onQuad, quad, pt, layer, regPlate, CAST } from '../lib/short.js';
import * as B from '../lib/boards.js';
const ANG = ['<set_a>', '<set_b>'];                      // only the plates this Short uses
const X = await S0('<stub folder in v3/>', ANG);
const { sin, cos, max, min, PI, hypot } = Math;
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  // ---- word times (every cut sits on a word; a re-voice keeps them) ----
  const tA = w(1, '<word>'), tB = w(1, '<word>');
  // ===== A. FRAME 0 -> line 1: ONE continuous move on the subject (the title already happening), ending in ONE flowing transition =====
  const p = X.place('<set_a>', 'head', '<cast>', '<act>', {}, 0.25, 1);          // or a 3D seat with { by: 'hip' }
  const z = X.headZ(p, 400);                                                     // head 300-470 px wide
  X.shot('<set_a>', 0, tB, { label: 'A <what happens>', cam: X.KC(0, [[0, p.hx, p.hy + 2.2 * p.r, z * 0.96], [tB, p.chest[0], p.chest[1], z * 2.6]]),
    people: [X.who('hero', p, [[-1, '<act>', {}]], { clipBelow: pt('<set_a>', '<mid top point>')[1] - 4 })], fore: [layer('<set_a>', 'mid')] });
  X.portal({ t0: tA - 0.25, t1: tB, at: (t) => X.scr(t, p.chest), fn: (t) => X.pic(B.chestBoard, t - (tA - 0.25)) });   // push INTO the body
  // ===== B. a board (its own world, always moving) =====
  X.board(B.chestBoard, tB, L0(2), { tl0: tA - 0.25, label: 'B <what the board shows>' });
  // ===== ... one block per phrase: X.shot / X.board + its transition (X.whip, X.portal, X.matchZ for a head-to-head match cut) =====
  // ===== Z. THE TWIST: the gag shown literally away from the story set; music stops + lowhit + push-in =====
  const tZ = w(8, '<first word of the gag sentence>');
  X.board(B.savannaBoard, tZ, END, { label: 'Z twist', diagram: false, cam: X.KC(tZ, [[tZ, 540, 980, 1.0], [END, 540, 940, 1.06]], false) });
  // ---- living details on the plates (screens, clocks, dust, glow) ----
  regPlate('<set_a>', (g, tl, v, so, t) => { /* clockFace(g, c, r); erLook(g, p, t); onQuad(g, quad(...), (q) => B.monitorScreenD(q, t)) */ });
  // ---- captions + sound ----
  X.caps({ em: ['<word>'], yAt: (t) => 1400 });
  X.sf(0, 'whoosh', -12); X.sf(tZ, 'lowhit', -8);
  return X.done({ music: { t0: 0, t1: tZ, gainRel: -18 }, beds: [[0, tB, 'room']] });
}
