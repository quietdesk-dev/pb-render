// kit/wide/v3l291.js (W6r 12-20, K2/K3): s291 "What If You Shaved Too Close". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice. Models: v3l286.js, v3l288.js, v3l277.js (head overlays), v3l284.js (ER).
// Shots (who: pose): 1 bath_m hero holdUp(razor, foam) (frame 0) | 2 er2_c hero lieBed + chin bump | 3 bath_s hero point (seated) | 4 kitchen_e dad holdUp(razor) | 5 board razor strokes up the chin |
//   6 bath_m CLOSE hero holdCup(razor, foam) | 7 board nicks + germs | 8 bath_w WIDE hero thinking | 9 class_a hero handsFace (seated, small bump) | 10 board bump swells | 11 bed_teen_a hero phone (seated, bump) |
//   12 board bump = grape | 13 er2_b hero lieBed + doctor docTool(scalpel) | 14 board drain | 15 street_c hero walk + bandage | 16 car_ps hero point + bandage |
//   17 living_a hero shrug (seated, BIG, bandage) + a zoom ring: SIX HAIRS (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carRider, standOn, ACTIONS, CAST, INK, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards291.js';
const ANG = ['bath_m', 'er2_c', 'bath_s', 'kitchen_e', 'bath_w', 'class_a', 'bed_teen_a', 'er2_b', 'street_c', 'car_ps', 'living_a'];
const X = await S0('s291-shaved-too-close', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.96 };   // a TEEN (his FIRST shave): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#3FA8E8', pants: '#2F3A5A' };
CAST.dad = { ...REAL_CAST.guyD, skin: HE.skin, hair: 'short', hairCol: HE.hairCol, brow: undefined, beard: 'tash', glasses: undefined, age: 1, kind: 'tee', top: '#D8483A', pants: '#3D4250', s: 1.05 };   // family: his skin + hair
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
// sw291: a kit pose with a small head sway (head only; the arms stay the kit's) + an optional face change at act-local exAt
ACTIONS.sw291 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; return P; };
// rock291: a visibly active person (frame 0): a head nod + a small body rock, kit arms untouched
ACTIONS.rock291 = (t, o = {}) => { const { amp = 1, ...r } = o, P = ACTIONS.pose(t, r); P.head += amp * 0.1 * sin(t * 9); P.lean += amp * 0.04 * sin(t * 7); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const stepN = (t0, t1, x, y, z, f0, marks) => { const keys = [[t0, x, y, z * f0]]; let f = f0; for (const [tm, r] of marks) { keys.push([tm - 0.05, x, y, z * f * 1.02]); f *= r; keys.push([tm + 0.2, x, y, z * f]); } keys.push([t1, x, y, z * f * 1.03]); return X.KC(t0, keys); };
  const HD = (p, act, o, t0) => (t) => X.jointAt(p, act, t - t0, o, 'Hd');   // the head joint of a person whose act entry is at t0
  const SK = HE.skin;
  // overlays on the head (follow the head joint): foam / bump (size k(t)) / bandage
  const foamOn = (p, act, o, t0) => (g, a, b, t) => { const h = HD(p, act, o, t0)(t); B.foam(g, h[0], h[1], p.r, p.f, 1, t); };
  const bumpOn = (p, act, o, t0, kf, opt = {}) => (g, a, b, t) => { const h = HD(p, act, o, t0)(t); B.bumpHead(g, h[0], h[1], p.r, p.f, typeof kf === 'function' ? kf(t) : kf, t, opt); };
  const bandOn = (p, act, o, t0, opt = {}) => (g, a, b, t) => { const h = HD(p, act, o, t0)(t); B.bandage(g, h[0], h[1], p.r, p.f, 1, opt); };
  // ---- cut times (word-timed) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, "here's") - 0.05, c3 = w(2, 'and') - 0.05, c4 = L0(3), c5 = 9.4, c6 = L0(4), c7 = 13.3, c8 = L0(5), c9 = 16.7, c10 = L0(6), c11 = 20.4, c12 = L0(7), c13 = 22.9, c14 = L0(8), c15 = 26.0, c16 = L0(9);
  // ---------- V1 FRAME 0 "This guy shaved too close" (bath_m): at the mirror, foam on his chin, the razor up ----------
  const BM = 'bath_m', o1 = PS('holdUp', { prop: 'razor291', at: -0.6, ex: 'happy' }), p1 = standOn(X, BM, 'mir', 'hero', 'rock291', o1, 1), z1 = X.headZ(p1, 330);
  X.shot(BM, 0, c1, { label: '1 he shaves at the mirror, foam on his chin, razor up (frame 0)', cam: push(0, c1, p1.hx + 0.1 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.97, 1.05),
    people: [X.who('me', p1, [[-1, 'rock291', o1]])], fore: [layer(BM, 'vanity'), foamOn(p1, 'rock291', o1, -1)] });
  // ---------- V2 "and landed in the ER." (er2_c flash-forward): in the ER bed, the big bump on his chin ----------
  const E2 = 'er2_c', o2 = PS('lieBed', { ex: 'pain' }), p2 = X.place(E2, 'head', 'hero', 'sw291', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.shot(E2, c1, c2, { label: '2 landed in the ER (flash-forward: in the ER bed, a big bump on his chin)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 0.6 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw291', o2]], { clipBelow: p2.hy + 1.15 * p2.r }), front: true }], fore: [layer(E2, 'blanket'), layer(E2, 'rails'), bumpOn(p2, 'sw291', o2, c1 - 1, 0.8)] });
  // ---------- V3 "It's his first shave ever," (bath_s): sitting on the closed lid, proudly pointing at his chin ----------
  const BS = 'bath_s', o3 = PS('point', { seated: 1, furn: false, at: 0.15, ex: 'happy' }), q3 = seated(BS, 'loHip', 'hero', 'sw291', o3, -1), p3 = q3.p, z3 = X.headZ(p3, 400);
  X.shot(BS, c2, c3, { label: "3 it's his first shave ever (on the toilet lid, proud, he points)", cam: push(c2, c3, p3.hx + 0.2 * p3.r, p3.hy + 1.5 * p3.r, z3 * 0.96, 1.06), people: [X.who('me', p3, [[c2 - 1, 'sw291', q3.o]])] });
  // ---------- V4 "and he uses his dad's old razor." (kitchen_e): the dad holds up the old razor ----------
  const KE = 'kitchen_e', o4 = PS('holdUp', { prop: 'razor291', ex: 'happy', at: 0.15 }), p4 = X.place(KE, 'fridgeHead', 'dad', 'sw291', o4, 0.25, 1), z4 = X.headZ(p4, 420);
  X.shot(KE, c3, c4, { label: "4 he uses his dad's old razor (kitchen: the dad holds it up)", cam: push(c3, c4, p4.hx, p4.hy + 1.1 * p4.r, z4 * 0.97, 1.05), people: [X.who('dad', p4, [[c3 - 1, 'sw291', o4]])] });
  // ---------- V5 [board] "He goes over the same spot" ----------
  X.board(B.strokeBoard, c4, c5, { label: '5 board: the razor drags UP the chin three times against the grain, the skin goes red', bg: '#2E6FA6', diagram: false, o: { skin: SK }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 975, 1.05]], false) });
  // ---------- V6 "again and again, against the grain." (bath_m CLOSE): the razor at his chin, foam, a tight framing ----------
  const o6 = PS('holdCup', { prop: 'razor291', ex: 'focus', at: 0.1 }), p6 = standOn(X, BM, 'mir', 'hero', 'sw291', o6, 1), z6 = X.headZ(p6, 520);
  X.shot(BM, c5, c6, { label: '6 again and again, against the grain (mirror CLOSE on the chin and the razor)', cam: push(c5, c6, p6.hx - 0.3 * p6.r, p6.hy + 1.5 * p6.r, z6 * 0.96, 1.07),
    people: [X.who('me', p6, [[c5 - 1, 'sw291', o6]])], fore: [layer(BM, 'vanity'), foamOn(p6, 'sw291', o6, c5 - 1)] });
  // ---------- V7 [board] "Tiny cuts open up, and germs slip into the hair roots." ----------
  X.board(B.nickBoard, c6, c7, { label: '7 board: tiny nicks open in the skin, germs drop in and dive down the hair roots', bg: '#4A2A5E', diagram: false, o: { skin: SK }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 975, 1.05]], false) });
  // ---------- V8 "the hair roots." (bath_w WIDE, <= 1.5 s): he stands on the bath mat, a hand at his chin ----------
  const BW = 'bath_w', o8 = PS('shrug', { ex: 'worried', at: 0.2, hold: 1.2 }), p8 = standOn(X, BW, 'mid', 'hero', 'sw291', o8, 1), z8 = X.headZ(p8, 230);
  X.shot(BW, c7, c8, { label: '8 hair roots (bathroom WIDE: he stands and shrugs)', cam: push(c7, c8, p8.hx, p8.hy + 1.9 * p8.r, z8 * 0.98, 1.03), people: [X.who('me', p8, [[c7 - 1, 'sw291', o8]])] });
  // ---------- V9 "Two days later, a bump on his chin swells up and throbs." (class_a): at his desk, hands on his cheeks, a small bump swelling ----------
  const CL = 'class_a', o9 = PS('handsFace', { seated: 1, furn: false, at: 0.1, ex: 'pain' }), q9 = seated(CL, 'hip', 'hero', 'sw291', o9, 1), p9 = q9.p, z9 = X.headZ(p9, 400), tSw = w(5, 'swells');
  X.shot(CL, c8, c9, { label: '9 two days later a bump on his chin swells up (class: hands on his cheeks, a small bump)', cam: push(c8, c9, p9.hx + 0.3 * p9.r, p9.hy + 1.5 * p9.r, z9 * 0.97, 1.05),
    people: [{ ...X.who('me', p9, [[c8 - 1, 'sw291', q9.o]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CL, 'mid'), bumpOn(p9, 'sw291', q9.o, c8 - 1, (t) => 0.28 + 0.2 * ss((t - tSw + 0.1) / 0.5), { dy: 1.0 })] });
  // ---------- V10 [board] bump swells + throbs ----------
  X.board(B.bumpBoard, c9, c10, { label: '10 board: the chin in profile, a red bump swells, soft throb rings', bg: '#8A2A4A', diagram: false, o: { skin: SK }, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 975, 1.05]], false) });
  // ---------- V11 "By the weekend, it's hot, hard," (bed_teen_a): on the bed edge he checks the big bump on his phone ----------
  const BA = 'bed_teen_a', o11 = PS('phone', { seated: 1, furn: false, at: 0.1, ex: 'worried' }), q11 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw291', o11, 1), p11 = q11.p, z11 = X.headZ(p11, 440);
  X.shot(BA, c10, c11, { label: "11 by the weekend it's hot, hard (bed edge: he checks the big bump on his phone)", cam: push(c10, c11, p11.hx + 0.1 * p11.r, p11.hy + 1.4 * p11.r, z11 * 0.96, 1.06),
    people: [X.who('me', p11, [[c10 - 1, 'sw291', q11.o]])], fore: [bumpOn(p11, 'sw291', q11.o, c10 - 1, 0.9)] });
  // ---------- V12 [board] "and the size of a grape." ----------
  X.board(B.grapeBoard, c11, c12, { label: '12 board: the bump next to a real grape (same size)', bg: '#3A2478', diagram: false, o: { skin: SK }, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 540, 975, 1.05]], false) });
  // ---------- V13 "At the ER, a doctor opens it up and drains it." (er2_b): he lies in bed, the doctor at the head with a scalpel at his chin ----------
  const EB = 'er2_b', o13 = PS('lieBed', { ex: 'worried' }), oD = PS('docTool', { prop: 'scalpel291', ex: 'focus', at: 0.05, furn: false });
  const p13 = X.place(EB, 'head', 'hero', 'sw291', o13, 0.25, 1), pD0 = X.place(EB, 'doc', 'doc', 'sw291', oD, 0.25, -1);
  const HA = X.jointAt(p13, 'sw291', 1.0, o13, 'Hd'), DH = X.jointAt(pD0, 'sw291', 1.0, oD, 'CF'), dk = pt(EB, 'doc');
  const pD = X.place(EB, [dk[0] + (HA[0] + 0.45 * p13.r - DH[0]), dk[1] + (HA[1] + 0.7 * p13.r - DH[1]), ppm(EB, 'doc')], 'doc', 'sw291', oD, 0.25, -1);
  const spanX = abs(pD.hx - p13.hx) + 4.2 * p13.r, spanY = abs(p13.hy - pD.hy) + 6.0 * p13.r, z13 = min(1080 / spanX, 1920 / spanY), cx13 = (p13.hx + pD.hx) / 2, cy13 = (pD.hy - 1.5 * pD.r + p13.hy + 3.5 * p13.r) / 2;
  X.shot(EB, c12, c13, { label: '13 at the ER a doctor opens it up and drains it (he lies in bed, the doctor holds a scalpel at the bump)', cam: push(c12, c13, cx13, cy13, z13, 1.03),
    people: [{ ...X.who('me', p13, [[c12 - 1, 'sw291', o13]], { clipBelow: p13.hy + 1.15 * p13.r }), front: true }, X.who('doc', pD, [[c12 - 1, 'sw291', oD]], { clipBelow: pt(EB, 'bedEdge')[1] })], fore: [layer(EB, 'mid'), bumpOn(p13, 'sw291', o13, c12 - 1, 1.0)] });
  // ---------- V14 [board] drain ----------
  X.board(B.drainBoard, c13, c14, { label: '14 board: the bump shrinks, a clean gauze pad covers it, a green check', bg: '#1E6E86', diagram: false, o: { skin: SK }, cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 975, 1.05]], false) });
  // ---------- V15 "He leaves with a big bandage" (street_c): he walks, a big white bandage on his chin ----------
  const SC = 'street_c', o15 = PS('carryBag', { ex: 'neutral' }), p15 = standOn(X, SC, 'walk', 'hero', 'sw291', o15, 1), z15 = X.headZ(p15, 400);
  X.shot(SC, c14, c15, { label: '15 he leaves with a big bandage (street: waist-up, he holds a bag of medicine, the bandage on his chin)', cam: push(c14, c15, p15.hx + 0.2 * p15.r, p15.hy + 1.4 * p15.r, z15 * 0.98, 1.05),
    people: [X.who('me', p15, [[c14 - 1, 'sw291', o15]])], fore: [bandOn(p15, 'sw291', o15, c14 - 1)] });
  // ---------- V16 "right on his chin." (car_ps): in the car he points ahead, the bandage on his chin (profile) ----------
  const CS = 'car_ps', o16 = PS('point', { ex: 'neutral', at: 0.2 }), q16 = sit(CS, carRider(X, CS, 'hero', -1, 'sw291', o16)), p16 = q16.p, z16 = X.headZ(p16, 420);
  X.shot(CS, c15, c16, { label: '16 right on his chin (in the car, profile, the bandage on his chin)', cam: push(c15, c16, p16.hx, p16.hy + 1.3 * p16.r, z16 * 0.96, 1.07), people: [X.who('me', p16, [[c15 - 1, 'sw291', q16.o]])],
    fore: [layer(CS, 'console'), bandOn(p16, 'sw291', q16.o, c15 - 1, { dx: 0.45, dy: 0.9, w: 0.7, h: 0.5 })] });
  // ---------- V17 THE PUNCHLINE "All that, to shave off six little chin hairs." (living_a): on the couch, BIG, the bandage, shrug, a ring with SIX hairs ----------
  const LA = 'living_a', o17 = PS('shrug', { at: 0.3, hold: 1.8, ex: 'happy', furn: false }), q17 = seated(LA, 'couchHip', 'hero', 'sw291', o17, 1), p17 = q17.p, z17 = X.headZ(p17, 400), r17 = p17.r, tR = L0(9) + 0.7;
  const ring = (g, a, b, t) => { const h = HD(p17, 'sw291', q17.o, c16 - 1)(t); B.hairsRing(g, h[0] - 2.3 * r17, h[1] - 0.2 * r17, 0.8 * r17, ss((t - tR) / 0.25), SK, t); };
  X.shot(LA, c16, END, { label: '17 PUNCHLINE: on the couch he shrugs, big, the bandage on his chin, a ring: SIX HAIRS', cam: X.KC(c16, [[c16, p17.hx - 1.0 * r17, p17.hy + 1.5 * r17, z17 * 0.88], [tR + 0.3, p17.hx - 1.0 * r17, p17.hy + 1.5 * r17, z17 * 0.9], [tR + 0.55, p17.hx - 0.7 * r17, p17.hy + 1.5 * r17, z17 * 1.0], [END, p17.hx - 0.7 * r17, p17.hy + 1.5 * r17, z17 * 1.02]]),
    people: [X.who('me', p17, [[c16 - 1, 'sw291', q17.o]])], fore: [layer(LA, 'table'), bandOn(p17, 'sw291', q17.o, c16 - 1), ring] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['shaved', 'close', 'ER', 'first', 'razor', 'again', 'grain', 'cuts', 'germs', 'bump', 'swells', 'throbs', 'hot', 'hard', 'grape', 'drains', 'bandage', 'chin', 'six', 'hairs'], yAt: () => 1480 });
  X.sf(w(1, 'shaved') + 0.05, 'pop', -12); X.sf(w(4, 'germs') - 0.02, 'tick', -10); X.sf(w(5, 'swells') - 0.02, 'thump', -9); X.sf(w(6, 'grape') - 0.05, 'ding', -12); X.sf(w(7, 'drains') - 0.05, 'pop', -11); X.sf(tR, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c16 }, beds: [[c12, c14, 'ward']] });
}
