// kit/wide/v3l277.js (W6b 12-20, K2 REBUILD, Sonnet): s277 "What If You Dropped Your Phone on Your Face".
// K2 rules: people are posed ONLY by the pose kit (wrappers change only the face/head/lean), clean cuts, no whips/pans/orbits, no same pose back to back.
// Shot list: 1 bed_teen_a phone (propped, frame 0) | 2 street_c stand + splint (flash-forward) | 3 living_a shrug | 4 field_a stand tired | 5 bed_teen_a_dark phone | 6 bed_teen_b_dark lieBed |
//   7 board slam | 8a bath_m handsFace (bleeds) | 8b bath_t shocked (swells) | 9 er2_b doctor docTool(syringe) | 10 board bone | 11 street_c walk + splint | 12 class_b sitChair + splint |
//   13 living_a phone + splint | 14 living_b holdUp(phone) + the phone-clip bubble (the punchline, hero big).
// Gaps vs the script table (no K2 pose): no lying-in-bed phone hold (K2 lieBed hides the hands) -> propped-up seated 'phone' + a board; no "shaking out his arms" -> stand, tired lean.
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards277.js';
const ANG = ['bed_teen_a', 'street_c', 'living_a', 'field_a', 'bed_teen_a_dark', 'bed_teen_b_dark', 'bath_m', 'bath_t', 'er2_b', 'class_b', 'living_b'];
const X = await S0('s277-dropped-phone-on-face', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = REAL_CAST.guyB;
CAST.hero = { ...HE, beard: null, kind: 'tee', top: '#3A8AE8', pants: '#2A2E5A' };
CAST.doc = { ...REAL_CAST.docA };
// live277 {p, nod, hz, lean, ex, ex2, exAt}: a kit pose + a small living head nod (+ an optional tired lean, an expression change at exAt); never touches the arms
ACTIONS.live277 = (t, o = {}) => { const P = ACTIONS.pose(t, { ...o, pose: o.p }); P.head += (o.nod ?? 0.04) * sin(t * (o.hz ?? 2.3)) + (o.hd ?? 0); P.lean += (o.lean ?? 0) * (1 + 0.15 * sin(t * 1.7)); if (o.ex) P.ex = o.ex; if (o.ex2 && t >= (o.exAt ?? 99)) P.ex = o.ex2; return P; };
export default function spec() {
  const { w } = X, END = X.dur, SE = {};
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const seatB = (A) => X.proj(A, [-0.3, 0.54, -1.08]);
  const push = (t0, t1, x, y, z, k = 1.05) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const HD = (p, act, o, t0) => (t) => X.jointAt(p, act, t - t0, o, 'Hd');
  // the splint on his nose from t0 to t1 (tape + metal plate), following the head joint
  const splintOn = (p, act, o, t0, t1) => X.tops(t0, t1, [(g, a, b, t) => { const h = HD(p, act, o, t0)(t); B.splint(g, h[0], h[1], p.r, p.f, ss((t - t0) / 0.1)); }]);
  // ---- word times ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, "here's") - 0.05, c3 = w(2, 'after') - 0.05, c4 = w(3, 'that') - 0.05, c5 = w(4, 'his') - 0.05, c6 = w(4, 'and') - 0.05;
  const c9 = w(6, 'swells') - 0.05, c10 = w(7, 'at') - 0.05, c11 = w(7, 'and') - 0.05, c12 = w(8, 'for') - 0.05, c14 = w(8, 'at') - 0.05 + 0.0, c15 = w(9, 'and') - 0.05, c16 = w(9, 'people') - 0.05;
  const c7b = w(5, 'nose') + 0.3;
  // ---------- V1 FRAME 0 "This guy dropped his phone" (bed_teen_a): sitting up in bed with his phone; on 'broke' he jolts, shocked ----------
  const BA = 'bed_teen_a', o1 = { p: 'phone', at: 0.1, seated: 1, furn: false, ex: 'tired', ex2: 'shocked', exAt: 1.0 + w(1, 'dropped') }, q1 = sit(BA, { p: X.place(BA, seatB(BA), 'hero', 'live277', o1, 0.25, 1, { by: 'hip' }), act: 'live277', o: o1 }), p1 = q1.p, z1 = X.headZ(p1, 385);
  X.shot(BA, 0, c1, { label: '1 he drops his phone (frame 0, sitting up in bed with the phone)', cam: push(0, c1, p1.hx, p1.hy + 1.5 * p1.r, z1 * 0.98, 1.05),
    people: [{ ...X.who('me', p1, [[-1, 'live277', o1]], { clipBelow: pt(BA, 'chestTop')[1] + 6.5 * p1.r }), hideBelow: 'FB', yaw: 0.2 }], fore: [layer(BA, 'mid')] });
  // ---------- V2 "and broke his nose." (street_c flash-forward): standing, a splint taped on his nose ----------
  const SC = 'street_c', o2 = { p: 'stand', ex: 'sad', nod: 0.03 }, p2 = standOn(X, SC, 'walk', 'hero', 'live277', o2, 1), z2 = X.headZ(p2, 385);
  X.shot(SC, c1, c2, { label: '2 and broke his nose (flash-forward: the splint on his nose)', cam: push(c1, c2, p2.hx - 0.2 * p2.r, p2.hy + 1.4 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'live277', o2]]), yaw: 0.3 }] });
  splintOn(p2, 'live277', o2, c1 - 1, c2);
  // ---------- V3 "Here's why." (living_a): palms up, why? ----------
  const LA = 'living_a', o3 = { p: 'shrug', at: 0.15, hold: 1.0, ex: 'worried', seated: 1, furn: false }, q3 = seated(LA, 'couchHip', 'hero', 'live277', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 385);
  X.shot(LA, c2, c3, { label: "3 here's why (living room, palms up)", cam: push(c2, c3, p3.hx, p3.hy + 1.4 * p3.r, z3 * 0.98, 1.05),
    people: [{ ...X.who('me', p3, [[c2 - 1, 'live277', o3]]), yaw: 0.3 }], fore: [layer(LA, 'table')] });
  // ---------- V4 "After soccer practice, his arms are dead tired." (field_a): head down, a heavy lean, arms hanging ----------
  const FD = 'field_a', o4 = { p: 'stand', ex: 'tired', lean: 0.1, hd: 0.14, nod: 0.05, hz: 1.3 }, p4 = standOn(X, FD, 'field', 'hero', 'live277', o4, 1), z4 = X.headZ(p4, 385);
  X.shot(FD, c3, c4, { label: '4 after soccer practice his arms are dead tired (field, a heavy lean)', cam: push(c3, c4, p4.hx - 0.2 * p4.r, p4.hy + 1.5 * p4.r, z4 * 0.98, 1.05),
    people: [{ ...X.who('me', p4, [[c3 - 1, 'live277', o4]]), yaw: 0.3 }] });
  // ---------- V5 "That night, he scrolls in bed with his phone over his face." (bed_teen_a_dark): sitting up in bed, the phone in his hand, the screen glow ----------
  const BD = 'bed_teen_a_dark', o5 = { p: 'phone', at: 0.1, seated: 1, furn: false, ex: 'tired', nod: 0.05 }, q5 = sit(BD, { p: X.place(BD, seatB(BD), 'hero', 'live277', o5, 0.25, 1, { by: 'hip' }), act: 'live277', o: o5 }), p5 = q5.p, z5 = X.headZ(p5, 385);
  X.shot(BD, c4, c5, { label: '5 that night he scrolls in bed (dark room, the phone in his hand)', cam: push(c4, c5, p5.hx, p5.hy + 1.5 * p5.r, z5 * 0.98, 1.06),
    people: [{ ...X.who('me', p5, [[c4 - 1, 'live277', o5]], { clipBelow: pt(BD, 'chestTop')[1] + 6.5 * p5.r }), hideBelow: 'FB', yaw: 0.2 }], fore: [layer(BD, 'mid')] });
  // ---------- V6 "His arm gets tired, and" (bed_teen_b_dark): he lies in bed, eyes heavy ----------
  const BB = 'bed_teen_b_dark', o6 = { p: 'lieBed', ex: 'tired', nod: 0.04, hz: 1.4 }, p6 = X.place(BB, 'lieHead', 'hero', 'pose', { pose: 'lieBed' }, 0.25, 1), z6 = X.headZ(p6, 385);
  X.shot(BB, c5, c6, { label: '6 his arm gets tired (lying in bed, eyes heavy)', cam: push(c5, c6, p6.hx + 0.6 * p6.r, p6.hy + 1.2 * p6.r, z6 * 0.98, 1.05),
    people: [{ ...X.who('me', p6, [[c5 - 1, 'live277', o6]], { clipBelow: p6.hy + 0.95 * p6.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- V7 [board] "the phone slips. The corner slams into the bridge of his nose." ----------
  X.board(B.slamBoard, c6, c7b, { label: '7 board: the phone slips, the corner slams into his nose, the bone cracks', bg: '#2A3A6A',
    o: { tremble: 0.1, slip: w(4, 'slips') - c6 - 0.02, hit: w(5, 'slams') - c6 + 0.02, skin: HE.skin }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7b, 540, 980, 1.05]], false) });
  // ---------- V8a "His nose bleeds" (bath_m): both hands on his cheeks, blood drips ----------
  const BM = 'bath_m', o8 = { p: 'handsFace', at: 0.1, ex: 'pain', nod: 0.03 }, p8 = standOn(X, BM, 'mir', 'hero', 'live277', o8, 1), z8 = X.headZ(p8, 385);
  X.shot(BM, c7b, c9, { label: '8a his nose bleeds (bathroom mirror, hands on his cheeks)', cam: push(c7b, c9, p8.hx - 0.2 * p8.r, p8.hy + 1.3 * p8.r, z8 * 0.98, 1.05),
    people: [{ ...X.who('me', p8, [[c7b - 1, 'live277', o8]]), yaw: 0.2 }] });
  X.tops(c7b, c9, [(g, a, b, t) => { const h = HD(p8, 'live277', o8, c7b)(t); B.noseHurt(g, h[0], h[1], p8.r, p8.f, t, 0.12 * ss((t - c7b) / 0.5), ss((t - w(6, 'bleeds') + 0.1) / 0.2), 0, HE.skin); }]);
  // ---------- V8b "and swells up like a golf ball." (bath_t): he jolts back, the swelling grows into a golf ball ----------
  const BT = 'bath_t', o9 = { p: 'shocked', at: 0.1, ex: 'shocked' }, p9 = standOn(X, BT, 'mir', 'hero', 'live277', o9, 1), z9 = X.headZ(p9, 385);
  X.shot(BT, c9, c10, { label: '8b swells up like a golf ball (shocked in the mirror, the nose swells)', cam: push(c9, c10, p9.hx - 0.2 * p9.r, p9.hy + 1.3 * p9.r, z9 * 0.98, 1.05),
    people: [{ ...X.who('me', p9, [[c9 - 1, 'live277', o9]]), yaw: 0.2 }] });
  X.tops(c9, c10, [(g, a, b, t) => { const h = HD(p9, 'live277', o9, c9)(t); B.noseHurt(g, h[0], h[1], p9.r, p9.f, t, 0.15 + 0.85 * ss((t - c9) / 1.1), 0.7, ss((t - w(6, 'golf') + 0.05) / 0.25), HE.skin); }]);
  // ---------- V9 "At the ER, the doctor numbs his nose" (er2_b): the doctor holds up the syringe ----------
  const EB = 'er2_b', oD = { p: 'docTool', prop: 'syringe', at: 0.05, ex: 'focus' }, pD = X.place(EB, 'nurse', 'doc', 'live277', oD, 0.25, -1), zD = X.headZ(pD, 385);
  X.shot(EB, c10, c11, { label: '9 at the ER the doctor numbs his nose (the syringe)', cam: push(c10, c11, pD.hx - 0.6 * pD.r, pD.hy + 0.9 * pD.r, zD * 0.98, 1.05),
    people: [{ ...X.who('doc', pD, [[c10 - 1, 'live277', oD]], { clipBelow: pD.hy + 4.8 * pD.r }), yaw: 0.3 }], fore: [layer(EB, 'mid')] });
  // ---------- V10 [board] "and pushes the bone back into place." ----------
  X.board(B.boneBoard, c11, c12, { label: '10 board: the doctor pushes the bone back into place', bg: '#BFE8F0', diagram: false, o: { push: w(7, 'back') - c11 - 0.05, skin: HE.skin }, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 540, 990, 1.06]], false) });
  // ---------- V11 "For a week, he wears a splint taped" (street_c walking): the splint on his nose, walking to school ----------
  const o11 = { pose: 'walk', rate: 0.5 }, p11 = standOn(X, SC, 'walk', 'hero', 'pose', o11, -1), z11 = X.headZ(p11, 385), T11 = c12 - 0.3;
  const hx11 = (t) => X.jointAt(p11, 'pose', t - T11, o11, 'Hd')[0] + (ACTIONS.pose(t - T11, o11).dx || 0) * p11.f * p11.sc;
  X.shot(SC, c12, c14, { label: '11 for a week he wears a splint (walking to school)', cam: X.KC(c12, [[c12, hx11(c12) - 0.3 * p11.r, p11.hy + 1.5 * p11.r, z11 * 0.98], [c14, hx11(c14) - 0.3 * p11.r, p11.hy + 1.4 * p11.r, z11 * 1.04]]),
    people: [{ ...X.who('me', p11, [[T11, 'pose', o11]]), yaw: 0.4 }] });
  X.tops(c12, c14, [(g, a, b, t) => { const h = X.jointAt(p11, 'pose', t - T11, o11, 'Hd'), dx = (ACTIONS.pose(t - T11, o11).dx || 0) * p11.f * p11.sc; B.splint(g, h[0] + dx, h[1], p11.r, p11.f, 1); }]);
  // ---------- V12 "across his nose at school." (class_b): at his desk, the splint, a worried look ----------
  const CB = 'class_b', o12 = { p: 'sitChair', seated: 1, furn: false, ex: 'worried', nod: 0.04 }, q12 = seated(CB, 'hip', 'hero', 'live277', o12, -1), p12 = q12.p, z12 = X.headZ(p12, 385);
  X.shot(CB, c14, c15, { label: '12 across his nose at school (at his desk, the splint)', cam: push(c14, c15, p12.hx - 0.3 * p12.r, p12.hy + 1.5 * p12.r, z12 * 0.98, 1.05),
    people: [{ ...X.who('me', p12, [[c14 - 1, 'live277', o12]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CB, 'mid')] });
  splintOn(p12, 'live277', o12, c14 - 1, c15);
  // ---------- V13 "And the video he was watching?" (living_a): on the couch with the splint, the phone in his hand ----------
  const o13 = { p: 'phone', at: 0.1, seated: 1, furn: false, ex: 'curious', nod: 0.04 }, q13 = seated(LA, 'couchHip', 'hero', 'live277', o13, -1), p13 = q13.p, z13 = X.headZ(p13, 385);
  X.shot(LA, c15, c16, { label: '13 and the video he was watching? (couch, the phone)', cam: push(c15, c16, p13.hx, p13.hy + 1.4 * p13.r, z13 * 0.98, 1.05),
    people: [{ ...X.who('me', p13, [[c15 - 1, 'live277', o13]]), yaw: 0.3 }], fore: [layer(LA, 'table')] });
  splintOn(p13, 'live277', o13, c15 - 1, c16);
  // ---------- V14 THE PUNCHLINE "People dropping their phones on their faces." (living_b): hero BIG, phone up, the clip in a bubble above him ----------
  const LB = 'living_b', o14 = { p: 'holdUp', prop: 'phone', at: 0.15, seated: 1, furn: false, ex: 'curious', nod: 0.03 }, q14 = seated(LB, 'couchHip', 'hero', 'live277', o14, 1), p14 = q14.p, z14 = X.headZ(p14, 385);
  const cy14 = p14.hy - 1.3 * p14.r, bub = [p14.hx + 0.1 * p14.r, p14.hy - 3.1 * p14.r], bR = 1.55 * p14.r;
  X.shot(LB, c16, END, { label: '14 people dropping their phones on their faces (hero big, the clip bubble)', cam: X.KC(c16, [[c16, p14.hx, cy14, z14 * 0.98], [END, p14.hx, cy14 - 8, z14 * 1.0]]),
    people: [{ ...X.who('me', p14, [[c16 - 1, 'live277', o14]]), yaw: 0.3 }], fore: [layer(LB, 'couch')] });
  splintOn(p14, 'live277', o14, c16 - 1, END);
  X.tops(c16, END, [(g, a, b, t) => B.clipBubble(g, bub[0], bub[1], bR, t - c16, ss((t - c16) / 0.2))]);
  X.key(c16, END, 'bubble', () => [bub[0] - bR, bub[1] - bR, bub[0] + bR, bub[1] + bR]);
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['phone', 'nose', 'broke', 'tired', 'scrolls', 'slips', 'slams', 'bridge', 'bleeds', 'swells', 'golf', 'ball', 'numbs', 'bone', 'splint', 'video', 'faces'], yAt: () => 1480 });
  X.sf(w(4, 'slips') + 0.2, 'whoosh', -12); X.sf(w(5, 'slams') + 0.02, 'thump', -6); X.sf(w(5, 'slams') + 0.12, 'pop', -9); X.sf(w(6, 'golf'), 'boing', -13); X.sf(w(7, 'back') + 0.05, 'pop', -9); X.sf(c16, 'lowhit', -10);
  return X.done({ music: { t0: 0, t1: c16 }, beds: [[0, c1, 'room'], [c5, c6, 'room'], [c10, c12, 'ward']] });
}
