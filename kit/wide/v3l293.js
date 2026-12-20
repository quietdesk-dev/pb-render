// kit/wide/v3l293.js (W6u 12-20, K2/K3): s293 "What If You Dyed Your Hair at Home". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice. Models: v3l291.js (head overlays, ER two-shot), v3l287.js (girl hero), v3l282.js (car_s mom), v3l252.js (swollen lids), v3l286.js (bed_teen_b).
// Shots (who: pose): 1 bath_m hero holdUp(bottle, goo) (frame 0) | 2 er2_c hero lieBed puffy | 3 street_c hero carryBag walk | 4 board box + SKIN TEST skipped | 5 bath_w hero handsOnHead (goo) |
//   6 bed_teen_a hero handsFace (seated, itch) | 7 board allergy | 8 bath_s hero holdCup(bottle) (seated) | 9 bed_teen_b hero lieBed (lids droop) | 10 bath_t hero point (eyes swollen shut) |
//   11 car_ps hero clutchChest (lips swell) | 12 car_s mom drive | 13 er2_b hero lieBed + doc docTool(syringe) | 14 board swelling down | 15 kitchen_e mom holdUp(box) | 16 board NATURAL BROWN box |
//   17 kitchen_b hero shrug (seated, BIG) + the box on the table (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carRider, carDriver, standOn, ACTIONS, CAST, INK, fitText } from '../lib/short.js';
import { REAL_CAST, HAIRC } from '../lib/real.js';
import { eyePuff } from '../lib/boards252.js';
import * as B from '../lib/boards293.js';
const ANG = ['bath_m', 'er2_c', 'street_c', 'bath_w', 'bed_teen_a', 'bath_s', 'bed_teen_b', 'bath_t', 'car_ps', 'car_s', 'er2_b', 'kitchen_e', 'kitchen_b'];
const X = await S0('s293-dyed-her-hair', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HAIR = HAIRC.brown;   // her natural colour: the hair, the box swatch and the table box all use this one constant
const HE = { ...REAL_CAST.girlB, hair: 'long', hairCol: HAIR, s: 0.9 };   // a TEEN girl (light skin, freckles, brown hair)
CAST.hero = { ...HE, kind: 'tee', top: '#2FB8A8', pants: '#2F3A5A' };
CAST.mom = { ...REAL_CAST.girlD, skin: HE.skin, hair: 'bob', hairCol: HAIRC.dkbrown, brow: '#6A4327', age: 1, kind: 'jacket', top: '#B8478A', inner: '#F6E7D8', s: 1.0 };   // family: her skin + a similar brown, a different look
CAST.doc = { ...REAL_CAST.docB };
const SK = HE.skin;
const PS = (pose, o = {}) => ({ pose, ...o });
// sw293: a kit pose with a small head sway (head only; the arms stay the kit's) + swollen cheeks (P.puff) + an optional face change at act-local exAt
ACTIONS.sw293 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, puff = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; if (puff) P.puff = puff; return P; };
// rock293: a visibly active person (frame 0): a head nod + a small body rock, kit arms untouched
ACTIONS.rock293 = (t, o = {}) => { const { amp = 1, ...r } = o, P = ACTIONS.pose(t, r); P.head += amp * 0.1 * sin(t * 9); P.lean += amp * 0.04 * sin(t * 7); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const HD = (p, act, o, t0) => (t) => X.jointAt(p, act, t - t0, o, 'Hd');
  const ramp = (a, b, v0 = 0, v1 = 1) => (t) => lerp(v0, v1, ss((t - a) / (b - a)));
  // overlays that follow the head joint of a person whose act entry is at t0
  const gooOn = (p, act, o, t0, kf = 1) => (g, a, b, t) => { const h = HD(p, act, o, t0)(t); B.goo(g, h[0], h[1], p.r, p.f, typeof kf === 'function' ? kf(t) : kf, t); };
  const itchOn = (p, act, o, t0, kf = 1) => (g, a, b, t) => { const h = HD(p, act, o, t0)(t); B.itchMarks(g, h[0], h[1], p.r, p.f, typeof kf === 'function' ? kf(t) : kf, t); };
  // the swollen face on the REAL hero (never on a board): both eyelids (boards252.eyePuff) + the lips, in head units like v3l252's FACE helper
  const hkOf = (p) => (CAST[p.who] || {}).hk || 0.86;
  const swell = (p, act, o, t0, Y, ke, kl, open) => (g, tl, v, t) => { const u = t - t0, P = ACTIONS[act](u, o), H = X.jointAt(p, act, u, o, 'Hd'), yw = max(-1, min(1, Y * (1 - 0.8 * (P.lookCam || 0)))), hk = hkOf(p), y = abs(yw), c = 11 * y;
    g.save(); g.translate(H[0], H[1]); g.scale(p.f * p.sc, p.sc); g.translate(-2.5 * sin(P.lean), 2.5 * cos(P.lean)); g.rotate(P.lean + P.head); g.scale(hk, hk); if (yw < 0) g.scale(-1, 1);
    const k = ke(t), op = typeof open === 'function' ? open(t) : open; if (k > 0) for (const [ex, dr] of [[c - 10.5 * (1 - 0.1 * y), 1], [c + 10.5 * (1 - 0.25 * y), -1]]) { eyePuff(g, ex, -1.5, k, SK, op, dr); if (!op) { g.fillStyle = `rgba(222,76,104,${0.3 * k})`; g.beginPath(); g.ellipse(ex, -1.1, 7.6 + 3.4 * k, 5.2 + 4.2 * k, 0, 0, 7); g.fill(); } }
    const kk = kl(t); if (kk > 0) B.lipsPuff(g, c * 0.9, 18, kk, SK); g.restore(); };
  // ---- cut times (word-timed) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, "here's") - 0.05, c3 = w(2, 'dye') - 0.05, c4 = L0(3), c5 = w(3, 'and') - 0.05, c6 = L0(4), c7 = w(4, 'chemicals') - 0.05, c8 = L0(5), c9 = w(5, 'swollen') - 0.05, c10 = L0(6),
    c11 = w(6, 'breathing') - 0.05, c12 = L0(7), c13 = w(7, 'bring') - 0.05, c14 = L0(8), c15 = w(8, 'box') - 0.05, c16 = w(9, 'natural') - 0.05, tLips = w(6, 'lips'), tSame = w(9, 'same');
  const YAW = 0.15;   // the default real-look yaw (the swollen-face overlay must use the person's own yaw)
  // ---------- V1 FRAME 0 "This girl dyed her hair," (bath_m): at the mirror, dye on her hair, the bottle up ----------
  const BM = 'bath_m', o1 = PS('holdUp', { prop: 'dyebottle293', at: -0.6, ex: 'happy' }), p1 = standOn(X, BM, 'mir', 'hero', 'rock293', o1, 1), z1 = X.headZ(p1, 380);
  X.shot(BM, 0, c1, { label: '1 she dyes her hair at the mirror, dye on her hair, the bottle up (frame 0)', cam: push(0, c1, p1.hx + 0.1 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.97, 1.05),
    people: [X.who('me', p1, [[-1, 'rock293', o1]])], fore: [layer(BM, 'vanity'), gooOn(p1, 'rock293', o1, -1, ramp(0, 0.9, 0.55, 1))] });
  // ---------- V2 "and her face swelled up." (er2_c flash-forward): in the ER bed, the face swollen (both lids, the lips) ----------
  const E2 = 'er2_c', o2 = PS('lieBed', { ex: 'pain', puff: 1 }), p2 = X.place(E2, 'head', 'hero', 'sw293', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.shot(E2, c1, c2, { label: '2 her face swelled up (flash-forward: in the ER bed, the lids and lips swollen)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 0.6 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw293', o2]], { clipBelow: p2.hy + 1.15 * p2.r }), front: true, yaw: YAW }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  X.tops(c1, c2, [swell(p2, 'sw293', o2, c1 - 1, YAW, () => 1, () => 1, false)]);
  // ---------- V3 "She buys a box of hair dye" (street_c): walking home with the shopping bag ----------
  const SC = 'street_c', o3 = PS('carryBag', { ex: 'happy' }), p3 = standOn(X, SC, 'walk', 'hero', 'sw293', o3, 1), z3 = X.headZ(p3, 400);
  X.shot(SC, c2, c3, { label: '3 she buys a box of hair dye (street: waist-up, walking with the shopping bag)', cam: push(c2, c3, p3.hx + 0.2 * p3.r, p3.hy + 1.4 * p3.r, z3 * 0.98, 1.05), people: [X.who('me', p3, [[c2 - 1, 'sw293', o3]])] });
  // ---------- V4 [board] "and skips the skin test on the label." ----------
  X.board(B.boxBoard, c3, c4, { label: '4 board: the dye box + its label card SKIN TEST FIRST, a red X, SKIPPED', bg: '#3A2478', diagram: false, o: { hair: HAIR }, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 975, 1.05]], false) });
  // ---------- V5 "She paints it on," (bath_w WIDE <= 1.5 s): both hands on her head working the dye in ----------
  const BW = 'bath_w', o5 = PS('handsOnHead', { at: 0.05, ex: 'focus' }), p5 = standOn(X, BW, 'mid', 'hero', 'sw293', o5, 1), z5 = X.headZ(p5, 300);
  X.shot(BW, c4, c5, { label: '5 she paints it on (bathroom WIDE: both hands on her head, working the dye in)', cam: push(c4, c5, p5.hx, p5.hy + 1.7 * p5.r, z5 * 0.98, 1.03), people: [X.who('me', p5, [[c4 - 1, 'sw293', o5]])], fore: [gooOn(p5, 'sw293', o5, c4 - 1, 1)] });
  // ---------- V6 "and her scalp starts to itch and burn." (bed_teen_a): on the bed edge, hands on her cheeks, itch marks ----------
  const BA = 'bed_teen_a', o6 = PS('handsFace', { seated: 1, furn: false, at: 0.1, ex: 'pain' }), q6 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw293', o6, 1), p6 = q6.p, z6 = X.headZ(p6, 400);
  X.shot(BA, c5, c6, { label: '6 her scalp itches and burns (bed edge: hands up, wincing, itch marks)', cam: push(c5, c6, p6.hx + 0.1 * p6.r, p6.hy + 1.4 * p6.r, z6 * 0.96, 1.06), people: [X.who('me', p6, [[c5 - 1, 'sw293', q6.o]])],
    fore: [gooOn(p6, 'sw293', q6.o, c5 - 1, 1), itchOn(p6, 'sw293', q6.o, c5 - 1, ramp(c5 + 0.5, c5 + 0.9))] });
  // ---------- V7 [board] "Her body is allergic to one of the chemicals" ----------
  X.board(B.allergyBoard, c6, c7, { label: '7 board: a dye molecule lands on the scalp, the alarm rings, plain blue defender cells rush in', bg: '#2E1A5E', diagram: false, o: { skin: SK, hair: HAIR }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 975, 1.05]], false) });
  // ---------- V8 "in the dye." (bath_s): sitting on the closed lid, she reads the bottle ----------
  const BS = 'bath_s', o8 = PS('holdCup', { prop: 'dyebottle293', seated: 1, furn: false, at: 0.1, ex: 'worried' }), q8 = seated(BS, 'loHip', 'hero', 'sw293', o8, -1), p8 = q8.p, z8 = X.headZ(p8, 400);
  X.shot(BS, c7, c8, { label: '8 the chemicals in the dye (on the toilet lid she holds the bottle and reads it)', cam: push(c7, c8, p8.hx + 0.2 * p8.r, p8.hy + 1.5 * p8.r, z8 * 0.96, 1.06), people: [X.who('me', p8, [[c7 - 1, 'sw293', q8.o]])], fore: [gooOn(p8, 'sw293', q8.o, c7 - 1, 1)] });
  // ---------- V9 "By morning, her eyes are" (bed_teen_b): waking in bed, shoulders + arms above the blanket, the lids droop ----------
  const BB = 'bed_teen_b', o9 = PS('lieBed', { ex: 'worried', puff: 0.5 }), p9 = X.place(BB, 'lieHead', 'hero', 'sw293', o9, 0.25, 1), z9 = X.headZ(p9, 400);
  X.shot(BB, c8, c9, { label: '9 by morning her eyes are (in bed, the lids start to droop)', cam: push(c8, c9, p9.hx + 0.5 * p9.r, p9.hy + 1.2 * p9.r, z9 * 0.97, 1.05),
    people: [{ ...X.who('me', p9, [[c8 - 1, 'sw293', o9]], { clipBelow: p9.hy + 1.5 * p9.r }), front: true, yaw: YAW }], fore: [layer(BB, 'blanket')] });
  X.tops(c8, c9, [swell(p9, 'sw293', o9, c8 - 1, YAW, ramp(c8, c9, 0.4, 0.7), () => 0, true)]);
  // ---------- V10 "swollen almost shut." (bath_t): she points at herself in the mirror, the eyes swollen almost shut ----------
  const BT = 'bath_t', o10 = PS('point', { at: 0.1, ex: 'worried' }), p10 = standOn(X, BT, 'mir', 'hero', 'sw293', o10, 1), z10 = X.headZ(p10, 400);
  X.shot(BT, c9, c10, { label: '10 swollen almost shut (bathroom: she points at the mirror, the lids swollen)', cam: push(c9, c10, p10.hx + 0.2 * p10.r, p10.hy + 1.3 * p10.r, z10 * 0.97, 1.05),
    people: [{ ...X.who('me', p10, [[c9 - 1, 'sw293', o10]]), yaw: YAW }], });
  X.tops(c9, c10, [swell(p10, 'sw293', o10, c9 - 1, YAW, () => 0.95, () => 0, false)]);
  // ---------- V11 "Her lips and throat start to swell," (car_ps): in the car she presses her chest, the lips swell ----------
  const CP = 'car_ps', o11 = PS('clutchChest', { ex: 'pain', at: 0.2, puff: 1 }), q11 = sit(CP, carRider(X, CP, 'hero', 1, 'sw293', o11)), p11 = q11.p, z11 = X.headZ(p11, 400);
  X.shot(CP, c10, c11, { label: '11 her lips and throat start to swell (car: both palms on her chest, the lips swell)', cam: push(c10, c11, p11.hx + 0.1 * p11.r, p11.hy + 1.3 * p11.r, z11 * 0.96, 1.06),
    people: [{ ...X.who('me', p11, [[c10 - 1, 'sw293', q11.o]]), yaw: YAW }], });
  X.tops(c10, c11, [swell(p11, 'sw293', q11.o, c10 - 1, YAW, () => 0.95, ramp(tLips, tLips + 0.8), false)]);
  // ---------- V12 "and breathing gets hard." (car_s): mom at the wheel, driving fast, scared ----------
  const CS = 'car_s', qD = sit(CS, carDriver(X, CS, 'mom', 1, { steer: [[0, -0.3], [0.8, -0.62], [1.6, -0.2], [2.6, -0.5]], ex: 'worried' })), pD = qD.p, zD = X.headZ(pD, 390), gX = pt(CS, 'gripL')[0];
  X.shot(CS, c11, c12, { label: '12 breathing gets hard (car: mom drives fast, scared)', cam: push(c11, c12, (pD.hx + gX) / 2, pD.hy + 1.25 * pD.r, zD * 0.97, 1.04), people: [X.who('mom', pD, [[c11 - 1, qD.act, qD.o]])], fore: [layer(CS, 'console')] });
  // ---------- V13 "At the ER, a shot" (er2_b): she lies in bed, the doctor at the bed gives the shot (syringe at her shoulder) ----------
  const EB = 'er2_b', o13 = PS('lieBed', { ex: 'worried', puff: 1 }), oD = PS('docTool', { prop: 'syringe', ex: 'focus', at: 0.05, furn: false });
  const p13 = X.place(EB, 'head', 'hero', 'sw293', o13, 0.25, 1), pD0 = X.place(EB, 'doc', 'doc', 'sw293', oD, 0.25, 1);
  const HA = X.jointAt(p13, 'sw293', 1.0, o13, 'Hd'), DH = X.jointAt(pD0, 'sw293', 1.0, oD, 'CF'), dk = pt(EB, 'doc');
  const pD13 = X.place(EB, [dk[0] + (HA[0] - 1.55 * p13.r - DH[0]), dk[1] + (HA[1] + 1.35 * p13.r - DH[1]), ppm(EB, 'doc')], 'doc', 'sw293', oD, 0.25, 1);   // the doctor stands left of the bed head facing her, the syringe hand at her shoulder
  const spanX = abs(pD13.hx - p13.hx) + 4.2 * p13.r, spanY = abs(p13.hy - pD13.hy) + 6.0 * p13.r, z13 = min(1080 / spanX, 1920 / spanY), cx13 = (p13.hx + pD13.hx) / 2, cy13 = (pD13.hy - 1.5 * pD13.r + p13.hy + 3.5 * p13.r) / 2;
  X.shot(EB, c12, c13, { label: '13 at the ER a shot (she lies in bed, the doctor beside the bed holds the syringe at her shoulder)', cam: push(c12, c13, cx13, cy13, z13, 1.03),
    people: [{ ...X.who('me', p13, [[c12 - 1, 'sw293', o13]], { clipBelow: p13.hy + 1.15 * p13.r }), front: true, yaw: YAW }, X.who('doc', pD13, [[c12 - 1, 'sw293', oD]], { clipBelow: pt(EB, 'bedEdge')[1] })],
    fore: [layer(EB, 'mid')] });
  X.tops(c12, c13, [swell(p13, 'sw293', o13, c12 - 1, YAW, () => 0.85, () => 0.8, false)]);
  // ---------- V14 [board] "and medicine bring the swelling down." ----------
  X.board(B.swellDownBoard, c13, c14, { label: '14 board: an IV drips, the gauge needle falls from red to green, a green check', bg: '#1E6E86', diagram: false, o: {}, cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 975, 1.05]], false) });
  // ---------- V15 "Her mom finally reads the box." (kitchen_e): mom holds up the dye box ----------
  const KE = 'kitchen_e', o15 = PS('holdUp', { prop: 'dyebox293', ex: 'focus', at: 0.15 }), p15 = X.place(KE, 'fridgeHead', 'mom', 'sw293', o15, 0.25, 1), z15 = X.headZ(p15, 370);
  X.shot(KE, c14, c15, { label: '15 her mom finally reads the box (kitchen: mom holds up the dye box)', cam: push(c14, c15, p15.hx, p15.hy + 1.1 * p15.r, z15 * 0.97, 1.05), people: [X.who('mom', p15, [[c14 - 1, 'sw293', o15]])] });
  // ---------- V16 [board] "The color she picked: " the box close-up, NATURAL BROWN ----------
  X.board(B.natBoard, c15, c16, { label: '16 board: the box close-up, the band reads NATURAL BROWN', bg: '#8A4A1E', diagram: false, o: { hair: HAIR }, cam: X.KC(c15, [[c15, 540, 960, 1.0], [c16, 540, 975, 1.04]], false) });
  // ---------- V17 THE PUNCHLINE "Natural Brown. The same color it already was." (kitchen_b): at the table, BIG, her brown hair, the box on the table, she shrugs ----------
  const KB = 'kitchen_b', o17 = PS('shrug', { seated: 1, furn: false, at: 0.3, hold: 1.8, ex: 'flat' }), q17 = seated(KB, 'seatHip', 'hero', 'sw293', o17, 1), p17 = q17.p, r17 = p17.r, tb = pt(KB, 'table');
  const bx = p17.hx + 2.75 * r17, by = tb[1] - 0.05 * r17, bh = 2.9 * r17, z17 = min(X.headZ(p17, 370), 1080 / (5.3 * r17)), cx17 = p17.hx + 1.25 * r17, cy17 = p17.hy + 0.9 * r17;
  X.shot(KB, c16, END, { label: '17 PUNCHLINE: at the kitchen table she shrugs, big, her brown hair, the NATURAL BROWN box on the table', cam: X.KC(c16, [[c16, cx17, cy17, z17 * 0.9], [tSame, cx17, cy17, z17 * 0.9], [tSame + 0.25, cx17, cy17, z17 * 1.03], [END, cx17, cy17, z17 * 1.05]]),
    people: [X.who('me', p17, [[c16 - 1, 'sw293', q17.o]])], fore: [layer(KB, 'mid'), (g, a, b, t) => B.tableBox(g, bx, by, bh, HAIR, 'NATURAL BROWN', ss((t - c16) / 0.2))] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['dyed', 'face', 'swelled', 'box', 'skin', 'test', 'itch', 'burn', 'allergic', 'chemicals', 'swollen', 'shut', 'lips', 'throat', 'breathing', 'ER', 'shot', 'medicine', 'reads', 'Natural', 'Brown', 'same'], yAt: () => 1480 });
  X.sf(w(1, 'dyed') + 0.05, 'pop', -12); X.sf(w(3, 'itch') - 0.02, 'tick', -10); X.sf(w(4, 'allergic') - 0.02, 'thump', -9); X.sf(w(7, 'shot') - 0.05, 'ding', -12); X.sf(tSame, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c16 }, beds: [[c12, c14, 'ward']] });
}
