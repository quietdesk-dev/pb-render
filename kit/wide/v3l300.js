// kit/wide/v3l300.js (W6x 12-20, K2/K3): s300 "What If You Lifted Too Heavy". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice. Models: v3l293.js (overlay on the eye, ER/clinic), v3l287.js (clinic_c two-shot), v3l294.js (living_a couch), v3l295.js (my own).
// Shots (who: pose): 1 living_b hero holdUp(dumbbell) (frame 0) | 2 kitchen_c hero shocked + red eye | 3 bath_m hero phone (the mirror selfie) | 4 board rack, the heaviest lifts out | 5 field_a hero holdUp(dumbbell, cheeks puffed) |
//   6 board pressure dial + vessel | 7 board eye cut-away, a vessel bursts | 8 street_c hero shrug (red eye) | 9 board POV dark blob | 10 clinic_c hero sitChair + doc talk (red eye) | 11 er_adult_b doc talk |
//   12 living_a hero sitCouch (wide) | 13 bed_teen_b hero lieBed | 14 kitchen_e hero cheer (eyes clear) | 15 living_a hero phone (seated, BIG) + the phone card: two hearts, one from Mom (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK, fitText } from '../lib/short.js';
import { REAL_CAST, HAIRC } from '../lib/real.js';
import * as B from '../lib/boards300.js';
const ANG = ['living_b', 'kitchen_a', 'kitchen_c', 'bath_m', 'field_a', 'street_c', 'clinic_c', 'er_adult_b', 'living_a', 'bed_teen_b', 'kitchen_e'];
const X = await S0('s300-lifted-too-heavy', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyC, beard: null, s: 0.95 };   // a TEEN (his mom likes the selfie): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#E8503A', pants: '#2F3A5A' };
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
// sw300: a kit pose with a small head sway (head only; the arms stay the kit's) + optional cheeks puffed (P.puff)
ACTIONS.sw300 = (t, o = {}) => { const { sw = 0.2, puff = 0, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (puff) P.puff = puff; if (ex2 && t >= exAt) P.ex = ex2; return P; };
// rock300: a visibly active person (frame 0): a head nod + a small body rock, kit arms untouched
ACTIONS.rock300 = (t, o = {}) => { const { amp = 1, ...r } = o, P = ACTIONS.pose(t, r); P.head += amp * 0.1 * sin(t * 9); P.lean += amp * 0.04 * sin(t * 7); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const hkOf = (p) => (CAST[p.who] || {}).hk || 0.86;
  // the red patch on ONE eye of the real hero (head units, like v3l293's swell): kf(t) = 0..1
  const redOn = (p, act, o, t0, Y, kf) => (g, tl, v, t) => { const k = kf(t); if (k <= 0) return; const u = t - t0, P = ACTIONS[act](u, o), H = X.jointAt(p, act, u, o, 'Hd'), yw = max(-1, min(1, Y * (1 - 0.8 * (P.lookCam || 0)))), hk = hkOf(p), y = abs(yw), c = 11 * y;
    g.save(); g.translate(H[0], H[1]); g.scale(p.f * p.sc, p.sc); g.translate(-2.5 * sin(P.lean), 2.5 * cos(P.lean)); g.rotate(P.lean + P.head); g.scale(hk, hk); if (yw < 0) g.scale(-1, 1);
    B.redEye(g, c - 10.5 * (1 - 0.1 * y), -1.5, k); g.restore(); };
  const one = () => 1, ramp = (a, b, v0 = 0, v1 = 1) => (t) => lerp(v0, v1, ss((t - a) / (b - a)));
  const YAW = 0.15;
  // ---- cut times (word-timed) ----
  const c1 = w(1, 'his') - 0.05, c2 = L0(2), c3 = w(2, 'so') - 0.05, c4 = L0(3), c5 = w(3, 'pushes') - 0.05, c6 = L0(4), c6b = w(4, 'tiny') - 0.05, c7 = L0(5), c8 = w(5, 'blob') - 0.1, c9 = L0(6), c10 = w(6, 'blood') - 0.05,
    c11 = L0(7), c12 = w(7, 'soak') - 0.05, c13 = L0(8), c14 = L0(9), tCard = w(9, 'got'), tMom = w(9, 'One');
  // ---------- V1 FRAME 0 "This guy lifted so heavy," (living_b): behind the couch, a big dumbbell heaved up, face straining ----------
  const YA = 'living_b', o1 = PS('holdUp', { prop: 'dumbbell300', at: -0.6, ex: 'determined' }), p1 = standOn(X, YA, 'behind', 'hero', 'rock300', o1, 1), z1 = X.headZ(p1, 360);
  X.shot(YA, 0, c1, { label: '1 he heaves a big dumbbell up behind the couch, face straining (frame 0)', cam: push(0, c1, p1.hx + 0.1 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.97, 1.05), people: [X.who('me', p1, [[-1, 'rock300', o1]])], fore: [layer(YA, 'couch')] });
  // ---------- V2 "his eye filled with blood." (kitchen_c flash-forward): he stares at us, shocked, one eye red ----------
  const K2 = 'kitchen_c', o2 = PS('shocked', { at: 0.3, ex: 'shocked' }), p2 = standOn(X, K2, 'counter', 'hero', 'sw300', o2, 1), z2 = X.headZ(p2, 360);
  X.shot(K2, c1, c2, { label: '2 his eye filled with blood (flash-forward: kitchen, shocked, one eye red)', cam: push(c1, c2, p2.hx + 0.1 * p2.r, p2.hy + 1.2 * p2.r, z2 * 0.97, 1.05), people: [{ ...X.who('me', p2, [[c1 - 1, 'sw300', o2]]), yaw: YAW }] });
  X.tops(c1, c2, [redOn(p2, 'sw300', o2, c1 - 1, YAW, ramp(c1 + 0.1, c1 + 0.5))]);
  // ---------- V3 "He wants a gym selfie," (bath_m): the mirror selfie, phone up ----------
  const BM = 'bath_m', o3 = PS('phone', { at: 0.3, ex: 'proud', ex2: 'grin', exAt: 1.8 }), p3 = standOn(X, BM, 'mir', 'hero', 'sw300', o3, 1), z3 = X.headZ(p3, 400);
  X.shot(BM, c2, c3, { label: '3 he wants a gym selfie (bathroom mirror: phone up, flexing for the selfie)', cam: push(c2, c3, p3.hx + 0.1 * p3.r, p3.hy + 1.3 * p3.r, z3 * 0.97, 1.05), people: [X.who('me', p3, [[c2 - 1, 'sw300', o3]])], fore: [layer(BM, 'vanity')] });
  // ---------- V4 [board] "so he grabs the heaviest weight he owns." ----------
  X.board(B.rackBoard, c3, c4, { label: '4 board: a dumbbell rack, light to heavy; the heaviest (90) lifts out', bg: '#1E2438', diagram: false, o: {}, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 975, 1.05]], false) });
  // ---------- V5 "He holds his breath and pushes" (field_a): he holds the dumbbell, cheeks puffed, straining ----------
  const FA = 'field_a', o5 = PS('holdUp', { prop: 'dumbbell300', at: 0.8, ex: 'determined', puff: 0.8 }), p5 = standOn(X, FA, 'field', 'hero', 'sw300', o5, 1), z5 = X.headZ(p5, 400);
  X.shot(FA, c4, c5, { label: '5 he holds his breath (field: the dumbbell up, cheeks puffed)', cam: push(c4, c5, p5.hx + 0.1 * p5.r, p5.hy + 1.3 * p5.r, z5 * 0.97, 1.05), people: [X.who('me', p5, [[c4 - 1, 'sw300', o5]])] });
  // ---------- V6 [board] "and pushes with everything he's got. The pressure" ----------
  X.board(B.pressureBoard, c5, c6, { label: '6 board: the pressure dial shoots into the red, a vessel bulges', bg: '#8A2A1E', diagram: false, o: {}, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 975, 1.05]], false) });
  // ---------- V6b "The pressure bursts a" (kitchen_a): both palms on his chest, hunched, straining ----------
  const KA = 'kitchen_a', o6b = PS('clutchChest', { at: 0.9, ex: 'pain' }), p6b = standOn(X, KA, 'counter', 'hero', 'sw300', o6b, 1), z6b = X.headZ(p6b, 380);
  X.shot(KA, c6, c6b, { label: '6b the pressure bursts (kitchen: both palms on his chest, hunched)', cam: push(c6, c6b, p6b.hx + 0.3 * p6b.r, p6b.hy + 1.4 * p6b.r, z6b * 0.97, 1.05), people: [X.who('me', p6b, [[c6 - 1, 'sw300', o6b]])] });
  // ---------- V7 [board] "bursts a tiny blood vessel in the back of his eye." ----------
  X.board(B.eyeBoard, c6b, c7, { label: '7 board: an eyeball cut-away, a tiny vessel at the back bursts, a red patch spreads', bg: '#4A2A7A', diagram: false, o: {}, cam: X.KC(c6b, [[c6b, 540, 960, 1.0], [c7, 540, 980, 1.06]], false) });
  // ---------- V8 "Suddenly, a dark blob" (street_c): he stops on the sidewalk and shrugs, confused, one eye red ----------
  const SC = 'street_c', o8 = PS('shrug', { at: 0.9, hold: 1.5, ex: 'worried' }), p8 = standOn(X, SC, 'walk', 'hero', 'sw300', o8, 1), z8 = X.headZ(p8, 400);
  X.shot(SC, c7, c8, { label: '8 suddenly (street: he stops and shrugs, confused, one eye red)', cam: push(c7, c8, p8.hx + 0.2 * p8.r, p8.hy + 1.3 * p8.r, z8 * 0.97, 1.05), people: [{ ...X.who('me', p8, [[c7 - 1, 'sw300', o8]]), yaw: YAW }] });
  X.tops(c7, c8, [redOn(p8, 'sw300', o8, c7 - 1, YAW, one)]);
  // ---------- V9 [board] "blocks the middle of his vision." his point of view ----------
  X.board(B.blobBoard, c8, c9, { label: '9 board: his view, a dark blob growing in the middle', bg: '#B8743A', diagram: false, o: {}, cam: X.KC(c8, [[c8, 540, 960, 1.0], [c9, 540, 975, 1.05]], false) });
  // ---------- V10 "An eye doctor sees blood" (clinic_c): he sits on the exam table, the doctor beside him talks ----------
  const KL = 'clinic_c', o10 = PS('sitChair', { seated: 1, furn: false, ex: 'worried' }), o10d = PS('talk', { seated: 1, furn: false, beats: [0.3, 0.9], ex: 'focus' }), q10 = seated(KL, 'patHip', 'hero', 'sw300', o10, 1), q10d = seated(KL, 'docHip', 'doc', 'sw300', o10d, -1), pP = q10.p, pDc = q10d.p;
  const z10 = min(X.headZ(pP, 300), 1080 / (abs(pDc.hx - pP.hx) + 4.6 * pP.r)), cx10 = (pP.hx - pP.r + pDc.hx + pDc.r) / 2, cy10 = (pP.hy + pDc.hy) / 2 + 1.0 * pP.r;
  X.shot(KL, c9, c10, { label: '10 an eye doctor sees blood (clinic: he sits on the table, one eye red, the doctor talks)', cam: X.KC(c9, [[c9, cx10, cy10, z10 * 0.97], [c10, cx10, cy10, z10 * 1.04]]),
    people: [{ ...X.who('me', pP, [[c9 - 1, 'sw300', q10.o]]), yaw: 0.5 }, { ...X.who('doc', pDc, [[c9 - 1, 'sw300', q10d.o]]), yaw: 0.5 }] });
  X.tops(c9, c10, [redOn(pP, 'sw300', q10.o, c9 - 1, 0.5, one)]);
  // ---------- V11 "pooled inside his eye." (er_adult_b): the eye doctor alone beside the bed, explaining ----------
  const EA = 'er_adult_b', o11 = PS('talk', { beats: [0.2, 0.8, 1.3], ex: 'focus' }), p11 = X.place(EA, 'doc', 'doc', 'sw300', o11, 0.25, 1), z11 = X.headZ(p11, 420);
  X.shot(EA, c10, c11, { label: '11 blood pooled inside his eye (the eye doctor explains, beside the bed)', cam: push(c10, c11, p11.hx + 0.2 * p11.r, p11.hy + 1.2 * p11.r, z11 * 0.97, 1.05), people: [X.who('doc', p11, [[c10 - 1, 'sw300', o11]], { clipBelow: pt(EA, 'bedEdge')[1] })], fore: [layer(EA, 'mid')] });
  // ---------- V12 "It takes months" (living_a): he waits on the couch, wide ----------
  const LA = 'living_a', o12 = PS('sitCouch', { seated: 1, furn: false, ex: 'calm' }), q12 = seated(LA, 'couchHip', 'hero', 'sw300', o12, 1), p12 = q12.p, z12 = X.headZ(p12, 300);
  X.shot(LA, c11, c12, { label: '12 it takes months (living room, wide: he waits on the couch, the red eye fading)', cam: push(c11, c12, p12.hx - 0.2 * p12.r, p12.hy + 2.0 * p12.r, z12 * 0.95, 1.04), people: [{ ...X.who('me', p12, [[c11 - 1, 'sw300', q12.o]]), yaw: YAW }], fore: [layer(LA, 'table')] });
  X.tops(c11, c12, [redOn(p12, 'sw300', q12.o, c11 - 1, YAW, ramp(c11, c12, 0.7, 0.35))]);
  // ---------- V13 "for his eye to soak the blood back up." (bed_teen_b): resting in bed, the eye almost clear ----------
  const BB = 'bed_teen_b', o13 = PS('lieBed', { ex: 'calm' }), p13 = X.place(BB, 'lieHead', 'hero', 'sw300', o13, 0.25, 1), z13 = X.headZ(p13, 400);
  X.shot(BB, c12, c13, { label: '13 the eye soaks the blood back up (in bed, resting, the red nearly gone)', cam: push(c12, c13, p13.hx + 0.5 * p13.r, p13.hy + 1.2 * p13.r, z13 * 0.97, 1.05),
    people: [{ ...X.who('me', p13, [[c12 - 1, 'sw300', o13]], { clipBelow: p13.hy + 1.5 * p13.r }), front: true, yaw: YAW }], fore: [layer(BB, 'blanket')] });
  X.tops(c12, c13, [redOn(p13, 'sw300', o13, c12 - 1, YAW, ramp(c12, c13, 0.35, 0.05))]);
  // ---------- V14 "Finally, he can see clearly again." (kitchen_e): both eyes clear, he cheers ----------
  const KE = 'kitchen_e', o14 = PS('cheer', { at: 0.9, ex: 'happy' }), p14 = X.place(KE, 'fridgeHead', 'hero', 'sw300', o14, 0.25, 1), z14 = X.headZ(p14, 380);
  X.shot(KE, c13, c14, { label: '14 finally he can see clearly again (kitchen: both eyes clear, he cheers)', cam: push(c13, c14, p14.hx, p14.hy + 1.1 * p14.r, z14 * 0.97, 1.05), people: [X.who('me', p14, [[c13 - 1, 'sw300', o14]])] });
  // ---------- V15 THE PUNCHLINE "And the gym selfie got two likes. One was his mom." (living_a): on the couch, BIG, the phone up; the phone card: two hearts, one from Mom ----------
  const o15 = PS('phone', { seated: 1, furn: false, at: 0.3, ex: 'sad' }), q15 = seated(LA, 'couchHip', 'hero', 'sw300', o15, 1), p15 = q15.p, r15 = p15.r, z15 = X.headZ(p15, 380);
  const cx15 = p15.hx + 0.8 * r15, cy15 = p15.hy + 0.9 * r15, tS1 = c14 + 1.2;
  X.shot(LA, c14, END, { label: '15 PUNCHLINE: the gym selfie got two likes, one from Mom (couch: BIG, the phone card beside his head: two hearts + Mom)', cam: X.KC(c14, [[c14, cx15, cy15, z15 * 0.93], [tS1, cx15, cy15, z15 * 0.93], [tS1 + 0.25, cx15, cy15, z15 * 1.03], [tMom - 0.1, cx15, cy15, z15 * 1.03], [tMom + 0.2, cx15, cy15 - 0.1 * r15, z15 * 1.16], [END, cx15, cy15 - 0.1 * r15, z15 * 1.18]]),
    people: [X.who('me', p15, [[c14 - 1, 'sw300', q15.o]])], fore: [layer(LA, 'table'), (g, a, b, t) => B.likesCard(g, p15.hx + 1.0 * r15, p15.hy - 1.3 * r15, 2.5 * r15, t - tCard, ss((t - tCard) / 0.15))] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['lifted', 'heavy', 'eye', 'blood', 'selfie', 'heaviest', 'breath', 'pushes', 'pressure', 'bursts', 'vessel', 'blob', 'vision', 'doctor', 'pooled', 'months', 'clearly', 'two', 'likes', 'mom'], yAt: () => 1480 });
  X.sf(w(1, 'lifted') + 0.05, 'pop', -12); X.sf(w(3, 'pushes') - 0.02, 'thump', -9); X.sf(w(4, 'bursts') - 0.02, 'pop', -10); X.sf(w(8, 'clearly') - 0.05, 'ding', -12); X.sf(tMom, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c14 }, beds: [[c9, c11, 'ward']] });
}
