// kit/wide/v3l282.js (W6g 12-20, K2): s282 "What If You Brushed Your Tongue Too Far". Poses ONLY from the K2 pose kit (wrappers change only face/head), clean cuts (no whips, pans, orbits), no same pose back to back.
// Shots (hero pose): 1 bath_m eat(brush) | 2 er2_c lieBed (flash) | 3 bed_teen_a phone (seated) | 4 bed_door handsFace | 5 bath_m eat(brush) | 6 bath_w clutchStomach (gag) | 7 board: down the throat |
//   8 car_s mom drive | 9 car_ps holdUp(tube) | 10 er2_w doc holdUp(tablet) | 11 board: the scan | 12 er_adult_b lieBed + doc talk | 13 board: scope pulls it out | 14 kitchen2_i stand -> holdUp(bagged brush) + brother shrug (the punchline).
// Gaps vs the script table (no K2 pose): breathe-into-hand (L2 = he texts/looks at his phone, worried), hide-the-bag (L8 = he holds the bagged brush up), brother walking in (he stands in the shot).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards282.js';
const ANG = ['bath_m', 'er2_c', 'bed_teen_a', 'bed_door', 'bath_w', 'car_s', 'car_ps', 'er2_w', 'er_adult_b', 'living_a', 'kitchen2_i'];
const X = await S0('s282-brushed-tongue-toothbrush', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, beard: null, hair: 'quiff', hairCol: REAL_CAST.guyA.hairCol };
CAST.hero = { ...HE, kind: 'tee', top: '#F2B233', pants: '#2F4C82', s: 0.98 };
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'long', kind: 'sweater', top: '#E8704A', pants: '#3A3F5A', s: 1.02 };
CAST.bro = { ...REAL_CAST.kidA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, kind: 'hoodie', top: '#3F8FE0', pants: '#3A3F58' };
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
// sw282: a kit pose with a small head sway (head only; the arms stay the kit's) so nobody is frozen
ACTIONS.sw282 = (t, o = {}) => { const { sw = 0.2, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); return P; };
export default function spec() {
  const { w } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const SK = HE.skin;
  // ---- word times ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, "here's") - 0.05, c3 = w(2, 'tonight') - 0.1, c4 = 7.15, c4b = w(3, 'pushing') - 0.05, c5 = w(4, 'gags') - 0.05, c6 = w(4, 'slides') - 0.05, c7 = 14.45;
  const c8 = w(5, 'and') - 0.05, c9 = w(6, 'at') - 0.05, c10 = w(6, 'shows') - 0.05, c11 = w(7, "it's") - 0.05, c12 = 23.75, c13 = 26.2, c13b = w(8, 'and') - 0.05, c14 = w(8, 'who') - 0.3;
  // ---------- V1 FRAME 0 "This guy brushed his tongue" (bath_m): at the mirror, the brush deep in his mouth, gagging ----------
  const BM = 'bath_m', o1 = PS('eat', { prop: 'brush282', at: -0.5, bites: 3, ex: 'worried' }), p1 = standOn(X, BM, 'mir', 'hero', 'sw282', o1, 1), z1 = X.headZ(p1, 450);
  X.shot(BM, 0, c1, { label: '1 he brushes his tongue (mirror, frame 0)', cam: push(0, c1, p1.hx, p1.hy + 1.15 * p1.r, z1 * 0.97, 1.05), people: [X.who('me', p1, [[-0.3, 'sw282', o1]])], fore: [layer(BM, 'vanity')] });
  // ---------- V2 "ended up in the ER." (er2_c flash-forward): in the ER bed, in pain ----------
  const E2 = 'er2_c', o2 = PS('lieBed', { ex: 'pain' }), p2 = X.place(E2, 'head', 'hero', 'pose', o2, 0.25, 1), z2 = X.headZ(p2, 385);
  X.shot(E2, c1, c2, { label: '2 ended up in the ER (flash-forward, in the ER bed)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 0.5 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw282', o2]], { clipBelow: p2.hy + 0.95 * p2.r }), front: true }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- V3 "Here's why. He has a big date tonight," (bed_teen_a): on the bed edge, looking at his phone, worried ----------
  const BA = 'bed_teen_a', o3 = PS('phone', { seated: 1, ex: 'worried' }), q3 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw282', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 430);
  X.shot(BA, c2, c3, { label: '3 a big date tonight (bed edge, on his phone, worried)', cam: push(c2, c3, p3.hx + 0.2 * p3.r, p3.hy + 1.4 * p3.r, z3 * 0.97, 1.05), people: [X.who('me', p3, [[c2 - 1, 'sw282', q3.o], [w(2, 'big') - 0.05, 'sw282', { ...q3.o, ex: 'happy' }]])] });
  // ---------- V4 "and he's scared his breath smells bad." (bed_door): standing, both hands on his cheeks ----------
  const BD = 'bed_door', o4 = PS('handsFace', { ex: 'worried' }), p4 = X.place(BD, 'momHead', 'hero', 'pose', o4, 0.25, 1), z4 = X.headZ(p4, 400);
  X.shot(BD, c3, c4, { label: "4 scared his breath smells bad (hands to his cheeks)", cam: push(c3, c4, p4.hx, p4.hy + 1.5 * p4.r, z4 * 0.97, 1.05),
    people: [{ ...X.who('me', p4, [[c3 - 1, 'sw282', o4]], { clipBelow: pt(BD, 'footTop')[1] }), hideBelow: 'FB' }], fore: [layer(BD, 'foot')] });
  // ---------- V5 "So he scrubs his tongue hard, pushing the brush way to the back." (bath_m): the brush strokes ----------
  const o5 = PS('eat', { prop: 'brush282', at: 0.1, bites: 3, ex: 'worried' }), p5 = standOn(X, BM, 'mir', 'hero', 'sw282', o5, 1), z5 = X.headZ(p5, 470);
  X.shot(BM, c4, c4b, { label: '5 he scrubs his tongue hard (mirror, closer)', cam: push(c4, c4b, p5.hx, p5.hy + 1.1 * p5.r, z5 * 0.97, 1.06), people: [X.who('me', p5, [[c4 - 0.2, 'sw282', o5]])], fore: [layer(BM, 'vanity')] });
  // ---------- V5b [board] "pushing the brush way to the back." ----------
  X.board(B.mouthBoard, c4b, c5, { label: '5b board: the brush pushes to the back of his tongue', bg: '#B8325A', diagram: false, o: { push: 0.35, skin: SK }, cam: X.KC(c4b, [[c4b, 540, 960, 1.0], [c5, 540, 975, 1.06]], false) });
  // ---------- V6 "He gags," (bath_w wide): hunched, both hands on his belly ----------
  const BW = 'bath_w', o6 = PS('clutchStomach', { ex: 'pain', at: 0.1 }), p6 = standOn(X, BW, 'mid', 'hero', 'sw282', o6, 1), z6 = X.headZ(p6, 230);
  X.shot(BW, c5, c6, { label: '6 he gags (bathroom wide, hunched)', cam: push(c5, c6, p6.hx, p6.hy + 1.9 * p6.r, z6 * 0.98, 1.03), people: [X.who('me', p6, [[c5 - 0.1, 'sw282', o6]])] });
  // ---------- V7 [board] "and the whole brush slides down his throat into his stomach." ----------
  X.board(B.throatBoard, c6, c7, { label: '7 board: the brush slides down his throat into his stomach', bg: '#2A8AA8', diagram: false, o: { slide: 0.1, skin: SK, hair: HE.hairCol, top: CAST.hero.top }, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 985, 1.05]], false) });
  // ---------- V8 "His mom rushes him to the ER," (car_s): mom at the wheel, worried ----------
  const CS = 'car_s', qD = sit(CS, carDriver(X, CS, 'mom', 1, { steer: [[0, -0.3], [0.8, -0.62], [1.6, -0.2], [2.6, -0.5]], ex: 'worried' })), pD = qD.p, zD = X.headZ(pD, 390), gX = pt(CS, 'gripL')[0];
  X.shot(CS, c7, c8, { label: '8 his mom rushes him to the ER (driving)', cam: push(c7, c8, (pD.hx + gX) / 2, pD.hy + 1.25 * pD.r, zD * 0.97, 1.04), people: [X.who('mom', pD, [[c7 - 1, qD.act, qD.o]])], fore: [layer(CS, 'console')] });
  // ---------- V9 "and he's still holding the toothpaste." (car_ps): in the passenger seat, the tube held up ----------
  const CP = 'car_ps', q9 = sit(CP, carRider(X, CP, 'hero', 1, 'sw282', PS('holdUp', { prop: 'tube282', furn: false, at: 0.3, ex: 'worried' }))), p9 = q9.p, z9 = X.headZ(p9, 380);
  X.shot(CP, c8, c9, { label: "9 he's still holding the toothpaste (car, tube held up)", cam: push(c8, c9, p9.hx + 0.5 * p9.r, p9.hy + 1.3 * p9.r, z9 * 0.97, 1.05), people: [X.who('me', p9, [[c8 - 1, 'sw282', q9.o]])], fore: [layer(CP, 'console')] });
  // ---------- V10 "At the ER, a scan" (er2_w): the doctor holds up a tablet ----------
  const EW = 'er2_w', oD = PS('holdUp', { prop: 'tablet282', at: 0.05, ex: 'focus' }), pDc = X.place(EW, 'nurse', 'doc', 'sw282', oD, 0.25, -1), zDc = X.headZ(pDc, 385);
  X.shot(EW, c9, c10, { label: '10 at the ER the doctor holds up a scan', cam: push(c9, c10, pDc.hx - 0.6 * pDc.r, pDc.hy + 0.9 * pDc.r, zDc * 0.97, 1.04), people: [X.who('doc', pDc, [[c9 - 1, 'sw282', oD]], { clipBelow: pDc.hy + 4.8 * pDc.r })], fore: [layer(EW, 'mid')] });
  // ---------- V11 [board] "shows the toothbrush lying in his stomach." ----------
  X.board(B.scanBoard, c10, c11, { label: '11 board: the scan shows the toothbrush in his stomach', bg: '#0E2A4A', o: { reveal: w(6, 'toothbrush') - c10 - 0.1 }, cam: X.KC(c10, [[c10, 540, 960, 1.0], [c11, 540, 985, 1.05]], false) });
  // ---------- V12 "It's too long to pass," (er_adult_b): he lies in the ER bed, the doctor explains ----------
  const EB = 'er_adult_b', o12 = PS('lieBed', { ex: 'worried' }), oDt = PS('talk', { beats: [0.2, 0.7], ex: 'focus' }), pp = X.place(EB, 'head', 'hero', 'pose', o12, 0.25, 1), pd = X.place(EB, 'doc', 'doc', 'pose', oDt, 0.25, 1);
  const zD2 = min(X.headZ(pd, 330), 1080 / (abs(pp.hx - pd.hx) + 3 * pd.r)), cxD = (pp.hx + pd.hx) / 2, cyD = (pp.hy + pd.hy) / 2 + 0.6 * pd.r;
  X.shot(EB, c11, c12, { label: "12 it's too long to pass (ER bed, the doctor explains)", cam: push(c11, c12, cxD, cyD, zD2, 1.04),
    people: [X.who('doc', pd, [[c11 - 1, 'sw282', oDt]], { clipBelow: pt(EB, 'bedEdge')[1] }), { ...X.who('me', pp, [[c11 - 1, 'sw282', o12]], { clipBelow: pp.hy + pp.r * 0.95 }), front: true }], fore: [layer(EB, 'mid')] });
  // ---------- V13 [board] "so doctors pull it out through his mouth." ----------
  X.board(B.scopeBoard, c12, c13, { label: '13 board: a scope grips the brush and pulls it out through his mouth', bg: '#5A3AA8', diagram: false, o: { grab: w(7, 'doctors') - c12 + 0.25, pull: w(7, 'pull') - c12 + 0.05, skin: SK, hair: HE.hairCol, top: CAST.hero.top }, cam: X.KC(c12, [[c12, 540, 960, 1.0], [c13, 540, 985, 1.05]], false) });
  // ---------- V14a "Back home," (living_a): on the couch, relieved ----------
  const LA = 'living_a', o14x = PS('sitCouch', { seated: 1, furn: false, ex: 'happy' }), q14x = seated(LA, 'couchHip', 'hero', 'sw282', o14x, 1), p14x = q14x.p, z14x = X.headZ(p14x, 380);
  X.shot(LA, c13, c13b, { label: '14a back home (on the couch, relieved)', cam: push(c13, c13b, p14x.hx - 0.4 * p14x.r, p14x.hy + 1.6 * p14x.r, z14x * 0.95, 1.05), people: [X.who('me', p14x, [[c13 - 1, 'sw282', q14x.o]])], fore: [layer(LA, 'table')] });
  // ---------- V14 THE PUNCHLINE "his little brother walks in and asks who took his toothbrush." (kitchen2_i) ----------
  const KI = 'kitchen2_i', hh = pt(KI, 'islandHead'), tW = w(8, 'who') - 0.2;
  const o14a = PS('stand', { ex: 'happy' }), o14b = PS('holdUp', { prop: 'bagbrush282', at: 0.05, ex: 'shocked' }), o14c = PS('shrug', { ex: 'curious', at: 0.2 });
  const pp14 = ppm(KI, 'islandHead'), p14 = X.place(KI, [hh[0] - 40, hh[1] + 170, pp14], 'hero', 'sw282', o14a, 0.25, 1), pB = X.place(KI, [hh[0] + 330, hh[1] + 560, pp14], 'bro', 'sw282', o14c, 0.25, -1), z14 = X.headZ(p14, 255);
  const cx14 = (p14.hx + pB.hx) / 2;
  X.shot(KI, c13b, END, { label: '14 PUNCHLINE: his little brother asks who took his toothbrush (hero holds the bagged brush)', cam: push(c13b, END, cx14, p14.hy + 1.2 * p14.r, z14 * 0.97, 1.03),
    people: [X.who('me', p14, [[c13b - 1, 'sw282', o14a], [tW, 'sw282', o14b]], { clipBelow: pt(KI, 'islandBack')[1] - 4 }), { ...X.who('bro', pB, [[c13b - 1, 'sw282', o14c]]), yaw: -0.3 }], fore: [layer(KI, 'island'), (g, a, b, t) => B.bagCard(g, cx14, p14.hy - 3.15 * p14.r, 3.2 * p14.r, ss((t - tW - 0.1) / 0.2))] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['tongue', 'er', 'date', 'breath', 'scrubs', 'gags', 'stomach', 'mom', 'toothpaste', 'scan', 'toothbrush', 'pull', 'mouth', 'brother'], yAt: () => 1480 });
  X.sf(w(4, 'gags') + 0.02, 'pop', -11); X.sf(w(4, 'stomach') + 0.05, 'thump', -10); X.sf(w(6, 'toothbrush') - 0.05, 'ding', -13); X.sf(w(7, 'pull') + 0.02, 'pop', -12); X.sf(w(8, 'toothbrush') - 0.02, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c14 }, beds: [[0, c1, 'room'], [c9, c12, 'ward']] });
}
