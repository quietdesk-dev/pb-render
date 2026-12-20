// kit/wide/v3l323.js (W7u 12-20, K2/K3): s323 "What If You Opened a Bag With Your Teeth". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. A TEEN hero ("his mom drives him"); mom clearly older (gray hair), same skin as the hero; docA = the dentist.
// Models: v3l315.js, v3l307.js, v3l305.js (clinic_d two-shot), v3l313.js (clinic_d doc alone). Props + boards in boards323.js (the bag in his teeth = the 'eat' pose with the bag at the mouth).
// Shots (who: pose): 1a living_a hero eat bag (couch, frame 0) | 1b bath_h hero handsFace (scream) | 2a kitchen_c hero shrug | 2b kitchen_b hero eat bag (seated) | 3 board crack | 3b living_b hero shocked |
//   4 kitchen_e hero holdUp tooth chip | 5a bath_m hero handsFace | 5b bath_t hero eat tissue | 6a car_s mom drive | 6b car_ps hero holdCup tissue | 7a clinic_c hero sitChair (mouth open) + doc docTool penlight |
//   7b clinic_d hero handsFace (seated) + doc talk | 8a board root canal + crown | 8b clinic_d doc holdUp crown | 9a hosp_h hero holdCup tissue + doc talk | 9b hall_b doc holdUp scissors + hero stand, BIG (punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carDriver, carRider, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards323.js';
const ANG = ['living_a', 'bath_h', 'kitchen_c', 'kitchen_b', 'living_b', 'kitchen_e', 'bath_m', 'bath_t', 'car_s', 'car_ps', 'clinic_c', 'clinic_d', 'hosp_h', 'hall_b'];
const X = await S0('s323-tore-a-bag-with-his-teeth', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.97 };   // a TEEN ("his mom drives him"): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#E8803A', pants: '#2A2E3A' };
CAST.mom = { ...REAL_CAST.girlE, skin: HE.skin, hair: 'bun', hairCol: '#B9B4AC', brow: '#8E8A84', age: 1, kind: 'sweater', top: '#C9573A', pants: '#3A3F5A', s: 1.04 };   // his mom: his skin, gray hair, clearly older
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
// the wrapper: only face / head (a small sway, an optional later face, an open mouth)
ACTIONS.sw323 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, mouth = null, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; if (mouth != null) P.mouth = mouth; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];   // keep the camera inside the plate (no black band)
  const push = (t0, t1, x, y, z, k = 1.05) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  // ---- cut times (absolute seconds, on words) ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c2b = w(2, 'tears') - 0.05, c3 = L0(3), c3b = w(3, 'shoots') - 0.07, c4 = L0(4), c5 = L0(5), c5b = w(5, 'and') - 0.05, c6 = L0(6), c6b = w(6, 'him') - 0.05,
    c7 = L0(7), c7b = w(7, 'crack') - 0.05, c7c = w(7, 'tooth') - 0.1, c8b = w(8, 'and') - 0.04, c9 = L0(9), c9b = w(9, 'hands') - 0.1;
  // ---------- 1a FRAME 0 "This guy ripped a bag with his teeth" (living_a): on the couch he pulls a snack bag with his teeth ----------
  const LA = 'living_a', o1 = PS('eat', { prop: 'bag323', bites: 1, at: -0.2, seated: 1, furn: false, ex: 'focus', sw: 0.5 }), q1 = seated(LA, 'couchHip', 'hero', 'sw323', o1, 1), p1 = q1.p, z1 = X.headZ(p1, 330);
  X.shot(LA, 0, c1, { label: '1a he ripped a bag with his teeth (frame 0: on the couch, the snack bag in his teeth, pulling)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.4 * p1.r, z1 * 0.97, 1.05),
    people: [X.who('me', p1, [[-1, 'sw323', q1.o]])], fore: [layer(LA, 'table')] });
  // ---------- 1b "and screamed. Here's why." (bath_h, flash-forward): both hands on his cheeks, mouth wide open ----------
  const BH = 'bath_h', o2 = PS('handsFace', { at: 0.05, ex: 'pain', mouth: 1, sw: 0.3 }), p2 = standOn(X, BH, 'sh', 'hero', 'sw323', o2, 1), z2 = X.headZ(p2, 330);
  X.shot(BH, c1, c2, { label: '1b and screamed (flash-forward: bathroom, both hands on his cheeks, mouth wide open)', cam: push(c1, c2, p2.hx + 0.2 * p2.r, p2.hy + 1.3 * p2.r, z2 * 0.97, 1.05),
    people: [X.who('me', p2, [[c1 - 1, 'sw323', o2]])] });
  // ---------- 2a "He can't find scissors," (kitchen_c): at the counter, palms up, no scissors ----------
  const KC = 'kitchen_c', o3 = PS('shrug', { at: 0.2, ex: 'worried', sw: 0.4 }), p3 = standOn(X, KC, 'counter', 'hero', 'sw323', o3, 1), z3 = X.headZ(p3, 330);
  X.shot(KC, c2, c2b, { label: "2a he can't find scissors (kitchen counter: palms up, no scissors)", cam: push(c2, c2b, p3.hx + 0.2 * p3.r, p3.hy + 1.3 * p3.r, z3 * 0.97, 1.05),
    people: [X.who('me', p3, [[c2 - 0.3, 'sw323', o3]])] });
  // ---------- 2b "so he tears into a snack bag." (kitchen_b): at the table, the bag in his teeth, pulling ----------
  const KB = 'kitchen_b', o4 = PS('eat', { prop: 'bag323', bites: 2, at: 0.0, seated: 1, furn: false, ex: 'focus', sw: 0.5 }), q4 = seated(KB, 'seatHip', 'hero', 'sw323', o4, 1), p4 = q4.p, z4 = X.headZ(p4, 330);
  X.shot(KB, c2b, c3, { label: '2b so he tears into a snack bag (kitchen table: the snack bag in his teeth, pulling hard)', cam: push(c2b, c3, p4.hx + 0.3 * p4.r, p4.hy + 1.5 * p4.r, z4 * 0.97, 1.05),
    people: [X.who('me', p4, [[c2b - 1, 'sw323', q4.o]])] });
  // ---------- 3 [board] "Crack! A sharp pain shoots" ----------
  X.board(B.crackBoard323, c3, c3b, { label: '3 board: a big front tooth, a crack zig-zags down it, a chip drops off, soft spark lines', bg: '#7A2E3A', diagram: false, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c3b, 540, 975, 1.05]], false) });
  // ---------- 3b "through his front tooth." (living_b): behind the couch, a jump back, hands spread, wincing ----------
  const LB = 'living_b', o5 = PS('shocked', { at: 0.0, ex: 'pain', mouth: 0.5, sw: 0.2 }), p5 = standOn(X, LB, 'behind', 'hero', 'sw323', o5, 1), z5 = X.headZ(p5, 330);
  X.shot(LB, c3b, c4, { label: '3b through his front tooth (living room: behind the couch, a jump back, hands spread, wincing)', cam: push(c3b, c4, p5.hx + 0.2 * p5.r, p5.hy + 1.2 * p5.r, z5 * 0.97, 1.05),
    people: [X.who('me', p5, [[c3b - 0.3, 'sw323', o5]])], fore: [layer(LB, 'couch')] });
  // ---------- 4 "A piece of his tooth is in his hand." (kitchen_e): at the fridge, he holds up a white tooth chip ----------
  const KE = 'kitchen_e', o6 = PS('holdUp', { prop: 'tooth323', at: 0.1, ex: 'worried', sw: 0.3 }), p6 = X.place(KE, 'fridgeHead', 'hero', 'sw323', o6, 0.25, 1), z6 = X.headZ(p6, 330);
  X.shot(KE, c4, c5, { label: '4 a piece of his tooth is in his hand (kitchen at the fridge: he holds up a white tooth chip, stunned)', cam: push(c4, c5, p6.hx + 0.2 * p6.r, p6.hy + 1.6 * p6.r, z6 * 0.97, 1.05),
    people: [X.who('me', p6, [[c4 - 0.3, 'sw323', o6]])] });
  // ---------- 5a "He gasps" (bath_m): at the mirror, both hands on his cheeks, mouth open ----------
  const BM = 'bath_m', o7 = PS('handsFace', { at: 0.05, ex: 'pain', mouth: 0.8, sw: 0.3 }), p7 = standOn(X, BM, 'mir', 'hero', 'sw323', o7, 1), z7 = X.headZ(p7, 330);
  X.shot(BM, c5, c5b, { label: '5a he gasps (bathroom mirror: both hands on his cheeks, mouth open)', cam: push(c5, c5b, p7.hx + 0.2 * p7.r, p7.hy + 1.3 * p7.r, z7 * 0.97, 1.05),
    people: [X.who('me', p7, [[c5 - 0.3, 'sw323', o7]])], fore: [layer(BM, 'vanity')] });
  // ---------- 5b "and tastes blood." (bath_t): a tissue pressed to his mouth, a red spot on it ----------
  const BT = 'bath_t', o8 = PS('eat', { prop: 'tissue323', bites: 1, at: 0.0, ex: 'pain', sw: 0.3 }), p8 = standOn(X, BT, 'mid', 'hero', 'sw323', o8, 1), z8 = X.headZ(p8, 330);
  X.shot(BT, c5b, c6, { label: '5b and tastes blood (bathroom: a tissue pressed to his mouth, a red spot on it)', cam: push(c5b, c6, p8.hx + 0.2 * p8.r, p8.hy + 1.3 * p8.r, z8 * 0.97, 1.05),
    people: [X.who('me', p8, [[c5b - 1, 'sw323', o8]])] });
  // ---------- 6a "His mom drives him" (car_s): mom at the wheel in profile, hurrying ----------
  const CS = 'car_s', qS = sit(CS, carDriver(X, CS, 'mom', 1, { steer: 0.5, shake: 1, ex: 'worried' })), pS = qS.p, z9 = X.headZ(pS, 330);
  X.shot(CS, c6, c6b, { label: '6a his mom drives him (car: mom at the wheel in profile, hurrying)', cam: push(c6, c6b, pS.hx + 0.9 * pS.r * pS.f, pS.hy + 1.5 * pS.r, z9, 1.04), people: [X.who('mom', pS, [[c6 - 1, qS.act, qS.o]])], fore: [layer(CS, 'console')] });
  // ---------- 6b "to an emergency dentist." (car_ps): the hero in the passenger seat, a tissue held at his mouth ----------
  const CP = 'car_ps', o9 = PS('holdCup', { prop: 'tissue323', at: 0.1, ex: 'worried', sw: 0.3 }), q9 = sit(CP, carRider(X, CP, 'hero', 1, 'sw323', o9)), p9 = q9.p, z10 = X.headZ(p9, 330);
  X.shot(CP, c6b, c7, { label: '6b to an emergency dentist (car: passenger seat, a tissue in his hand held up, worried)', cam: push(c6b, c7, p9.hx + 0.1 * p9.r, p9.hy + 1.3 * p9.r, z10, 1.04), people: [X.who('me', p9, [[c6b - 1, 'sw323', q9.o]])] });
  // ---------- 7a "The dentist says the crack" (clinic_c): he sits on the chair, mouth open; the dentist holds a penlight ----------
  const CC = 'clinic_c', o10 = PS('sitChair', { seated: 1, furn: false, dangle: 1, at: 0.1, ex: 'worried', mouth: 0.7 }), o10d = PS('docTool', { prop: 'penlight', seated: 1, furn: false, at: 0.1, ex: 'focus' });
  const q10 = seated(CC, 'patHip', 'hero', 'sw323', o10, 1), p10 = q10.p, q10d = seated(CC, 'docHip', 'doc', 'sw323', o10d, -1), pD = q10d.p;
  const z11 = min(X.headZ(p10, 300), 1080 / (abs(p10.hx - pD.hx) + 3.2 * p10.r)), cx11 = (p10.hx + pD.hx) / 2, cy11 = max(960 / z11, (p10.hy + pD.hy) / 2 + 0.7 * p10.r);
  X.shot(CC, c7, c7b, { label: '7a the dentist says the crack (clinic: he sits mouth open, the dentist holds a penlight)', cam: push(c7, c7b, cx11, cy11, z11, 1.04),
    people: [X.who('doc', pD, [[c7 - 1, 'sw323', q10d.o]]), X.who('me', p10, [[c7 - 1, 'sw323', q10.o]])] });
  // ---------- 7b "goes deep into the tooth." (clinic_d): seated, both hands on his cheeks, the dentist talks ----------
  const CD = 'clinic_d', o11 = PS('handsFace', { seated: 1, furn: false, at: 0.1, ex: 'worried', sw: 0.3 }), o11d = PS('talk', { seated: 1, furn: false, beats: [0.2, 0.8], at: 0.1, ex: 'focus' });
  const q11 = seated(CD, [pt(CD, 'patHip')[0] - 400, pt(CD, 'patHip')[1], ppm(CD, 'patHip')], 'hero', 'sw323', o11, 1), p11 = q11.p;
  const q11d = seated(CD, [1290, pt(CD, 'docHead')[1] + 0.0, ppm(CD, 'docHead')], 'doc', 'sw323', o11d, -1), p11d = q11d.p;
  const z12 = min(X.headZ(p11, 300), 1080 / (abs(p11.hx - p11d.hx) + 3.4 * p11.r)), cx12 = (p11.hx + p11d.hx) / 2;
  X.shot(CD, c7b, c7c, { label: '7b goes deep into the tooth (clinic: seated, both hands on his cheeks, the dentist talks)', cam: push(c7b, c7c, cx12, p11.hy + 1.0 * p11.r, z12, 1.04),
    people: [X.who('doc', p11d, [[c7b - 1, 'sw323', q11d.o]]), X.who('me', p11, [[c7b - 1, 'sw323', q11.o]])] });
  // ---------- 8a [board] "He needs a root canal" ----------
  X.board(B.toothBoard323, c7c, c8b, { label: '8a board: a tooth cutaway, the crack runs to the root, the nerve canal fills tan, a gold crown slides on', bg: '#2A5B8C', diagram: false, cam: X.KC(c7c, [[c7c, 540, 960, 1.0], [c8b, 540, 975, 1.04]], false) });
  // ---------- 8b "and a crown to save it." (clinic_d): the dentist holds up a gold crown ----------
  const o12 = PS('holdUp', { prop: 'crown323', at: 0.1, ex: 'focus', sw: 0.2 }), p12 = X.place(CD, [1180, pt(CD, 'docHead')[1], ppm(CD, 'docHead')], 'doc', 'sw323', o12, 0.25, -1), z13 = X.headZ(p12, 400);
  X.shot(CD, c8b, c9, { label: '8b and a crown to save it (clinic: the dentist holds up a gold crown)', cam: push(c8b, c9, p12.hx - 0.1 * p12.r, p12.hy + 1.6 * p12.r, z13 * 0.97, 1.05),
    people: [X.who('doc', p12, [[c8b - 1, 'sw323', o12]])] });
  // ---------- 9a "On his way out, the dentist" (hosp_h): the hero holds a tissue to his cheek, the dentist talks beside him ----------
  const HH = 'hosp_h', o13 = PS('holdCup', { prop: 'tissue323', at: 0.1, ex: 'worried', sw: 0.3 }), o13d = PS('talk', { beats: [0.3, 1.0], at: 0.1, ex: 'focus', sw: 0.2 }), p13 = slide(standOn(X, HH, 'push', 'hero', 'sw323', o13, 1), 330);
  const p13d = X.place(HH, [p13.hx + 2.5 * p13.r, p13.hy + 0.02 * p13.r, ppm(HH, 'pushHead')], 'doc', 'sw323', o13d, 0.25, -1), z14 = min(X.headZ(p13, 290), 1080 / (abs(p13.hx - p13d.hx) + 3.9 * p13.r));
  X.shot(HH, c9, c9b, { label: '9a on his way out, the dentist (hospital hall: the hero holds a tissue to his cheek, the dentist talks beside him)', cam: push(c9, c9b, (p13.hx + p13d.hx) / 2, p13.hy + 1.5 * p13.r, z14, 1.04),
    people: [X.who('doc', p13d, [[c9 - 1, 'sw323', o13d]]), X.who('me', p13, [[c9 - 1, 'sw323', o13]])] });
  // ---------- 9b THE PUNCHLINE "hands him a free pair of scissors." (hall_b): the dentist holds the scissors out, the hero stands BIG, deadpan ----------
  const HB = 'hall_b', o14 = PS('stand', { ex: 'flat', sw: 0.3 }), o14d = PS('holdUp', { prop: 'scissors323', at: 0.1, ex: 'focus', sw: 0.2 }), p14 = X.place(HB, 'head', 'hero', 'sw323', o14, 0.25, 1);
  const p14d = X.place(HB, [p14.hx + 2.5 * p14.r, p14.hy + 0.02 * p14.r, ppm(HB, 'head')], 'doc', 'sw323', o14d, 0.25, -1), z15 = min(X.headZ(p14, 290), 1080 / (abs(p14.hx - p14d.hx) + 3.9 * p14.r));
  X.shot(HB, c9b, END, { label: '9b PUNCHLINE: hands him a free pair of scissors (hall: the dentist holds the scissors out, the hero stands big and deadpan)', cam: push(c9b, END, (p14.hx + p14d.hx) / 2, p14.hy + 1.5 * p14.r, z15, 1.03),
    people: [X.who('doc', p14d, [[c9b - 1, 'sw323', o14d]]), X.who('me', p14, [[c9b - 1, 'sw323', o14]])] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['bag', 'teeth', 'screamed', 'scissors', 'crack', 'sharp', 'pain', 'tooth', 'blood', 'dentist', 'deep', 'root', 'canal', 'crown', 'free'], yAt: (t) => (t >= c9b ? 1480 : 1480) });
  X.sf(w(3, 'crack') - 0.02, 'thump', -11); X.sf(w(4, 'tooth') - 0.05, 'pop', -12); X.sf(w(8, 'crown') - 0.05, 'ding', -12); X.sf(w(9, 'scissors') - 0.05, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c7, c8b, 'room']] });
}
