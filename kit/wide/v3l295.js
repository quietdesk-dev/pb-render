// kit/wide/v3l295.js (W6x 12-20, K2/K3): s295 "What If You Caught a Falling Knife". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice. Models: v3l293.js (girl hero, ER two-shot), v3l287.js (clinic_c two-shot, wrist overlay), v3l294.js (living_a couch).
// Shots (who: pose): 1 kitchen_a hero shocked + a falling knife (frame 0) | 2 er2_c hero lieBed | 3 kitchen_d hero holdUp(sandwich) | 4 board knife slides off | 5 kitchen_c hero holdUp(knife) |
//   6 board fingers close on the blade | 7 bath_m hero winceHand (towel) | 8 board one finger stays stiff | 9 er2_b hero lieBed + doc docTool(penlight) | 10 board cord cut |
//   11 er_adult_b doc docTool(needle) | 12 board stitched | 13 clinic_c hero sitChair (splint) + doc shrug | 14 class_a hero phone (seated, splint) | 15 living_a hero sitCouch |
//   16 kitchen_g hero point | 17 kitchen_b hero shrug (seated, BIG) + the empty plate, the licked-clean knife, the dog on the table (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK, fitText } from '../lib/short.js';
import { REAL_CAST, HAIRC } from '../lib/real.js';
import * as B from '../lib/boards295.js';
const ANG = ['kitchen_a', 'er2_c', 'kitchen_e', 'kitchen_c', 'bath_m', 'er2_b', 'er_adult_b', 'clinic_c', 'living_a', 'kitchen_f', 'bed_teen_a', 'kitchen_b'];
const X = await S0('s295-caught-a-falling-knife', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.girlC, s: 0.9 };   // a TEEN girl (class, texting): s3 skin, black bob
CAST.hero = { ...HE, kind: 'tee', top: '#2FB8A8', pants: '#2F3A5A' };
CAST.doc = { ...REAL_CAST.docB };
const SK = HE.skin;
const PS = (pose, o = {}) => ({ pose, ...o });
// sw295: a kit pose with a small head sway (head only; the arms stay the kit's)
ACTIONS.sw295 = (t, o = {}) => { const { sw = 0.2, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); return P; };
// rock295: a visibly active person (frame 0): a head nod + a small body rock, kit arms untouched
ACTIONS.rock295 = (t, o = {}) => { const { amp = 1, ...r } = o, P = ACTIONS.pose(t, r); P.head += amp * 0.1 * sin(t * 9); P.lean += amp * 0.04 * sin(t * 7); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const wrapOn = (p, act, o, t0, kind, k) => (g, a, b, t) => { const W = X.jointAt(p, act, t - t0, o, 'WF'), C = X.jointAt(p, act, t - t0, o, 'CF'); B.handWrap(g, W, C, p.r, kind, k, t); };
  // ---- cut times (word-timed) ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c3 = w(2, 'and') - 0.05, c4 = L0(3), c5 = w(3, 'right') - 0.05, c6 = w(4, 'The'), c7 = w(4, 'finger') - 0.05, c8 = L0(5), c9 = w(5, 'blade') - 0.05,
    c10 = L0(6), c11 = w(6, 'two') - 0.08, c12 = L0(7), c13 = w(7, 'so') - 0.06, c14 = L0(8), c15 = w(8, 'checks') - 0.03, c16 = L0(9);
  // ---------- V1 FRAME 0 "This girl caught a falling knife" (kitchen_a): at the counter, hands up, snatching at the falling knife ----------
  const KA = 'kitchen_a', o1 = PS('shocked', { at: -0.5, ex: 'shocked' }), p1 = standOn(X, KA, 'counter', 'hero', 'rock295', o1, 1), z1 = X.headZ(p1, 400);
  const kf1 = (g, a, b, t) => { const k = ss(t / 1.3); B.knifeFly(g, p1.hx + 1.55 * p1.r, p1.hy + lerp(0.5, 3.4, k) * p1.r, 1.1 * p1.r, 0.5 + 5.4 * t, 1); };
  X.shot(KA, 0, c1, { label: '1 she snatches at a falling knife at the counter (frame 0)', cam: push(0, c1, p1.hx + 0.7 * p1.r, p1.hy + 1.6 * p1.r, z1 * 0.97, 1.05),
    people: [X.who('me', p1, [[-1, 'rock295', o1]])], fore: [kf1] });
  // ---------- V2 "needed surgery." (er2_c flash-forward): in the ER bed ----------
  const E2 = 'er2_c', o2 = PS('lieBed', { ex: 'pain' }), p2 = X.place(E2, 'head', 'hero', 'sw295', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.shot(E2, c1, c2, { label: '2 needed surgery (flash-forward: in the ER bed)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 0.6 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw295', o2]], { clipBelow: p2.hy + 1.15 * p2.r }), front: true, yaw: 0.15 }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- V3 "She's making a sandwich," (kitchen_e): at the fridge she holds the sandwich at her chest ----------
  const KE = 'kitchen_e', o3 = PS('holdCup', { prop: 'sandwich', at: 0.1, ex: 'happy' }), p3 = X.place(KE, 'fridgeHead', 'hero', 'sw295', o3, 0.25, 1), z3 = X.headZ(p3, 370);
  X.shot(KE, c2, c3, { label: "3 she's making a sandwich (kitchen: holds it at her chest)", cam: push(c2, c3, p3.hx, p3.hy + 1.1 * p3.r, z3 * 0.97, 1.05), people: [X.who('me', p3, [[c2 - 1, 'sw295', o3]])] });
  // ---------- V4 [board] "and the knife slides off the counter." ----------
  X.board(B.slideBoard, c3, c4, { label: '4 board: the knife slides off the counter edge and falls', bg: '#C98A50', diagram: false, o: {}, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c4, 540, 975, 1.04]], false) });
  // ---------- V5 "Without thinking, she grabs it," (kitchen_c): the knife in her hand ----------
  const KC = 'kitchen_c', o5 = PS('holdUp', { prop: 'knife295', at: 1.0, ex: 'shocked' }), p5 = standOn(X, KC, 'counter', 'hero', 'sw295', o5, 1), z5 = X.headZ(p5, 350);
  X.shot(KC, c4, c5, { label: '5 without thinking she grabs it (kitchen: the knife in her hand)', cam: push(c4, c5, p5.hx + 0.3 * p5.r, p5.hy + 1.3 * p5.r, z5 * 0.97, 1.05), people: [X.who('me', p5, [[c4 - 1, 'sw295', o5]])] });
  // ---------- V6 [board] "right by the blade." fingers close on the blade ----------
  X.board(B.grabBoard, c5, c6, { label: '6 board: her fingers close on the blade, a small red patch', bg: '#B0643A', diagram: false, o: { skin: SK }, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 975, 1.05]], false) });
  // ---------- V7 "The cut is deep," (bath_m): towel on her hand, she winces ----------
  const BM = 'bath_m', o7 = PS('winceHand', { at: 0.9, ex: 'pain' }), p7 = standOn(X, BM, 'mir', 'hero', 'sw295', o7, 1), z7 = X.headZ(p7, 370);
  X.shot(BM, c6, c7, { label: '7 the cut is deep (bathroom: a towel on her hand, she winces)', cam: push(c6, c7, p7.hx + 0.1 * p7.r, p7.hy + 1.3 * p7.r, z7 * 0.97, 1.05),
    people: [X.who('me', p7, [[c6 - 1, 'sw295', o7]])], fore: [layer(BM, 'vanity'), wrapOn(p7, 'sw295', o7, c6 - 1, 'towel', 1.3)] });
  // ---------- V8 [board] "and one finger won't bend anymore." ----------
  X.board(B.fingerBoard, c7, c8, { label: "8 board: three fingers curl, one stays stiff (bandage, a bend arrow with a red X)", bg: '#2C6A9A', diagram: false, o: { skin: SK }, cam: X.KC(c7, [[c7, 540, 960, 1.0], [c8, 540, 975, 1.05]], false) });
  // ---------- V9 "At the ER, doctors find the blade" (er2_b): she lies in bed, the doctor beside the bed shines a light ----------
  const EB = 'er2_b', o9 = PS('lieBed', { ex: 'worried' }), oD = PS('docTool', { prop: 'penlight', ex: 'focus', at: 0.05, furn: false });
  const p9 = X.place(EB, 'head', 'hero', 'sw295', o9, 0.25, 1), pD0 = X.place(EB, 'doc', 'doc', 'sw295', oD, 0.25, 1);
  const HA = X.jointAt(p9, 'sw295', 1.0, o9, 'Hd'), DH = X.jointAt(pD0, 'sw295', 1.0, oD, 'CF'), dk = pt(EB, 'doc');
  const pD9 = X.place(EB, [dk[0] + (HA[0] - 1.55 * p9.r - DH[0]), dk[1] + (HA[1] + 1.35 * p9.r - DH[1]), ppm(EB, 'doc')], 'doc', 'sw295', oD, 0.25, 1);
  const spanX = abs(pD9.hx - p9.hx) + 4.2 * p9.r, spanY = abs(p9.hy - pD9.hy) + 6.0 * p9.r, z9 = min(1080 / spanX, 1920 / spanY), cx9 = (p9.hx + pD9.hx) / 2, cy9 = (pD9.hy - 1.5 * pD9.r + p9.hy + 3.5 * p9.r) / 2;
  X.shot(EB, c8, c9, { label: '9 at the ER the doctors look (she lies in bed, the doctor beside the bed shines a light)', cam: push(c8, c9, cx9, cy9, z9, 1.03),
    people: [{ ...X.who('me', p9, [[c8 - 1, 'sw295', o9]], { clipBelow: p9.hy + 1.15 * p9.r }), front: true, yaw: 0.15 }, X.who('doc', pD9, [[c8 - 1, 'sw295', oD]], { clipBelow: pt(EB, 'bedEdge')[1] })],
    fore: [layer(EB, 'mid')] });
  // ---------- V10 [board] "cut the cord that bends it." ----------
  X.board(B.cordBoard, c9, c10, { label: '10 board: the forearm cut-away, the cord is cut in two, the finger stays straight', bg: '#7A2E4A', diagram: false, o: { skin: SK }, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 975, 1.05]], false) });
  // ---------- V11 "Surgeons stitch" (er_adult_b): the surgeon with a needle ----------
  const EA = 'er_adult_b', o11 = PS('docTool', { prop: 'needle295', ex: 'focus', at: 0.05, furn: false }), pD11 = X.place(EA, 'doc', 'doc', 'sw295', o11, 0.25, 1), z11 = X.headZ(pD11, 420);
  X.shot(EA, c10, c11, { label: '11 surgeons stitch (the surgeon holds up a needle and thread)', cam: push(c10, c11, pD11.hx + 0.2 * pD11.r, pD11.hy + 1.2 * pD11.r, z11 * 0.97, 1.05),
    people: [X.who('doc', pD11, [[c10 - 1, 'sw295', o11]], { clipBelow: pt(EA, 'bedEdge')[1] })], fore: [layer(EA, 'mid')] });
  // ---------- V12 [board] "the two ends back together." ----------
  X.board(B.stitchBoard, c11, c12, { label: '12 board: the two cord ends are pulled together and stitched, the finger bends', bg: '#1F6E4E', diagram: false, o: { skin: SK }, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 540, 975, 1.05]], false) });
  // ---------- V13 "Her hand goes in a splint for months," (clinic_c): she sits on the exam table, the splint on her hand, the doctor beside her ----------
  const KL = 'clinic_c', o13 = PS('sitChair', { seated: 1, furn: false, ex: 'sad' }), o13d = PS('shrug', { seated: 1, furn: false, at: 0.4, hold: 1.4, ex: 'flat' }), q13 = seated(KL, 'patHip', 'hero', 'sw295', o13, 1), q13d = seated(KL, 'docHip', 'doc', 'sw295', o13d, -1), pP = q13.p, pDc = q13d.p;
  const z13 = min(X.headZ(pP, 300), 1080 / (abs(pDc.hx - pP.hx) + 4.6 * pP.r)), cx13 = (pP.hx - pP.r + pDc.hx + pDc.r) / 2, cy13 = (pP.hy + pDc.hy) / 2 + 1.0 * pP.r;
  X.shot(KL, c12, c13, { label: '13 her hand goes in a splint for months (clinic: she sits on the table, the splint on her hand, the doctor beside)', cam: X.KC(c12, [[c12, cx13, cy13, z13 * 0.97], [c13, cx13, cy13, z13 * 1.04]]),
    people: [{ ...X.who('me', pP, [[c12 - 1, 'sw295', q13.o]]), yaw: 0.5 }, { ...X.who('doc', pDc, [[c12 - 1, 'sw295', q13d.o]]), yaw: 0.5 }], fore: [wrapOn(pP, 'sw295', q13.o, c12 - 1, 'splint', 1.3)] });
  // ---------- V14 "so no texting with that hand." (bed_teen_a): on the bed edge, the splint hand holds the phone, the other thumb taps ----------
  const BA = 'bed_teen_a', o14 = PS('phone', { seated: 1, furn: false, at: 0.3 }), q14 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw295', o14, 1), p14 = q14.p, z14 = X.headZ(p14, 400);
  X.shot(BA, c13, c14, { label: '14 no texting with that hand (bed edge: the splint hand holds the phone, the other thumb taps)', cam: push(c13, c14, p14.hx + 0.2 * p14.r, p14.hy + 1.4 * p14.r, z14 * 0.97, 1.05),
    people: [X.who('me', p14, [[c13 - 1, 'sw295', q14.o]])], fore: [wrapOn(p14, 'sw295', q14.o, c13 - 1, 'splint', 0.7)] });
  // ---------- V15 "Back home," (living_a): she flops on the couch ----------
  const LA = 'living_a', o15 = PS('sitCouch', { seated: 1, furn: false, ex: 'calm' }), q15 = seated(LA, 'couchHip', 'hero', 'sw295', o15, 1), p15 = q15.p, z15 = X.headZ(p15, 380);
  X.shot(LA, c14, c15, { label: '15 back home (living room: she sits on the couch)', cam: push(c14, c15, p15.hx - 0.4 * p15.r, p15.hy + 1.6 * p15.r, z15 * 0.95, 1.05), people: [X.who('me', p15, [[c14 - 1, 'sw295', q15.o]])], fore: [layer(LA, 'table')] });
  // ---------- V16 "she finally checks on her sandwich." (kitchen_f): she comes back to the counter and points down at the spot ----------
  const KG = 'kitchen_f', o16 = PS('point', { at: 0.9, ex: 'worried' }), p16 = standOn(X, KG, 'counter', 'hero', 'sw295', o16, 1), z16 = X.headZ(p16, 340);
  X.shot(KG, c15, c16, { label: '16 she finally checks on her sandwich (kitchen: she looks and points)', cam: push(c15, c16, p16.hx + 0.3 * p16.r, p16.hy + 1.3 * p16.r, z16 * 0.97, 1.05), people: [X.who('me', p16, [[c15 - 1, 'sw295', o16]])] });
  // ---------- V17 THE PUNCHLINE "The dog ate it. And he licked the knife clean." (kitchen_b): she shrugs at the table, BIG; the empty plate + the clean knife + the dog on the table ----------
  const KB = 'kitchen_b', o17 = PS('shrug', { seated: 1, furn: false, at: 1.0, hold: 1.8, ex: 'shocked' }), q17 = seated(KB, 'seatHip', 'hero', 'sw295', o17, 1), p17 = q17.p, r17 = p17.r, tb = pt(KB, 'table');
  const ty = tb[1] - 0.08 * r17, zH = X.headZ(p17, 360), zW = 1080 / (5.0 * r17), zV = 1920 / ((ty - p17.hy) + 2.6 * r17), z17 = min(zH, zW, zV), cx17 = p17.hx + 1.2 * r17, cy17 = (p17.hy - 1.4 * r17 + ty + 0.9 * r17) / 2;
  const tL = w(9, 'licked');
  X.shot(KB, c16, END, { label: '17 PUNCHLINE: at the kitchen table she shrugs, big; the empty plate, the licked-clean knife and the dog standing on the table', cam: X.KC(c16, [[c16, cx17, cy17, z17 * 0.96], [tL, cx17, cy17, z17 * 0.96], [tL + 0.25, cx17, cy17, z17 * 1.02], [END, cx17, cy17, z17 * 1.04]]),
    people: [X.who('me', p17, [[c16 - 1, 'sw295', q17.o]])], fore: [layer(KB, 'mid'), (g, a, b, t) => { B.dogOnTable(g, p17.hx + 2.95 * r17, ty - 0.12 * r17, r17, -1, t - c16, ss((t - c16) / 0.2)); B.tableScene(g, p17.hx + 1.4 * r17, ty + 0.02 * r17, r17, t - c16, ss((t - c16) / 0.2)); }] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['knife', 'surgery', 'sandwich', 'grabs', 'blade', 'cut', 'deep', 'finger', 'bend', 'ER', 'cord', 'stitch', 'splint', 'texting', 'dog', 'ate', 'licked', 'clean'], yAt: () => 1480 });
  X.sf(w(1, 'knife') + 0.05, 'pop', -12); X.sf(w(3, 'grabs') - 0.02, 'thump', -9); X.sf(w(4, 'deep') - 0.02, 'tick', -10); X.sf(w(6, 'stitch') - 0.05, 'ding', -12); X.sf(tL, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c16 }, beds: [[c8, c10, 'ward']] });
}
