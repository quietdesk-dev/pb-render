// kit/wide/v3l304.js (W7n 12-20, K2/K3): s304 "What If You Walked Barefoot on Hot Pavement". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face/dx), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. Models: v3l311.js (girl hero, clinic, walk), v3l301.js (two shots per line), v3l320.js.
// Hero = a TEEN-ish girl (girlC, bare legs in shorts, BAREFOOT = foot colour = her skin). street_a/b/c are ONE place family: never cut street -> street.
// Shots (who: pose): 1a street_c hero walk (frame 0, feet in view) | 1b bed_teen_a hero sitChair (flash) | 2a car_ps_lot hero winceHand | 2b street_a hero stand |
//   3a board heat | 3b street_b hero shocked | 4a field_a hero handsOnHead | 4b street_c hero cheer (hop) | 5a yard_b stranger shrug + jacket falls | 5b street_b hero stand on the jacket |
//   6a bed_teen_b hero lieBed | 6b board blistered soles | 7a clinic_c hero sitChair + doc talk (seated) | 7b board stove | 8a living_a hero sitCouch | 8b hosp_h hero crutches walk |
//   9a living_c_party hero holdCup (seated in the armchair) | 9b yard_w hero shrug BIG in snow boots + friend shocked (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carRider, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN } from '../lib/real.js';
import * as B from '../lib/boards304.js';
const ANG = ['street_c', 'bed_teen_a', 'car_ps_lot', 'street_a', 'street_b', 'field_a', 'yard_b', 'bed_teen_b', 'clinic_c', 'living_a', 'hosp_h', 'living_c_party', 'yard_w'];
const X = await S0('s304-walked-barefoot-on-hot-pavement', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const SK = SKIN.s3;   // her skin
const HE = { ...REAL_CAST.girlC, hair: 'bob', kind: 'tee', top: '#F2C230', shorts: '#2F6FD8', pants: '#2F6FD8', s: 0.93 };
CAST.hero = { ...HE, shoe: SK, sole: '#BF8660' };                                            // BAREFOOT: the foot is her own skin
CAST.heroB = { ...HE, shoe: '#2F5FD0', sole: '#F4F4EE', socks: '#FFFFFF', boots: 1 };         // the punchline: snow boots on bare legs
CAST.man = { ...REAL_CAST.guyC, kind: 'jacket', top: '#8A5A2E', inner: '#F4F2EC', pants: '#2A2E3A' };   // the stranger: an adult man, nothing like her
CAST.fr1 = { ...REAL_CAST.girlA, kind: 'tee', top: '#E8503A', shorts: '#F4F2EC', pants: '#F4F2EC', s: 0.95 };   // pool-party friends (swim top, shorts)
CAST.fr2 = { ...REAL_CAST.girlD, kind: 'tee', top: '#2FB8B0', shorts: '#F28CA8', pants: '#F28CA8', s: 0.96 };
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw304 = (t, o = {}) => { const { sw = 0.2, fr = 3.1, still = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * fr); if (!Number.isFinite(P.dx)) P.dx = (still || !['walk', 'run', 'crutches'].includes(r.pose)) ? 0 : t * 100 * (r.rate || 1); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];   // keep the camera inside the plate (no black band)
  const push = (t0, t1, x, y, z, k = 1.05) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const V = { walk: 586 };   // px/s per unit of rate (measured in the cloud, 12-20)
  const midAt = (p, kind, rate, f, T, tm, C) => slide(p, (C - f * V[kind] * rate * (tm - T)) - p.hx);
  const c1 = w(1, 'feet') - 0.05, c2 = L0(2), c2b = w(2, 'at') - 0.05, c3 = L0(3), c3b = w(3, 'it') - 0.05, c4 = L0(4), c4b = w(4, 'hops') - 0.05, c5 = L0(5), c5b = w(5, 'on') - 0.05,
    c6 = L0(6), c6b = w(6, 'bottoms') - 0.1, c7 = L0(7), c7b = w(7, 'like') - 0.05, c8 = L0(8), c8b = w(8, 'around') - 0.05, c9 = L0(9), c9b = w(9, 'snow') - 0.1;
  // ---------- 1a FRAME 0 "This girl walked barefoot," (street_c): she walks on the blacktop, bare feet in view, flinching ----------
  const SC = 'street_c', R1 = PS('walk', { rate: 0.3, ex: 'worried' }), T1 = -0.3, p1 = midAt(standOn(X, SC, 'walk', 'hero', 'sw304', PS('stand'), 1), 'walk', 0.3, 1, T1, c1 / 2, 810), ft1 = pt(SC, 'walkFeet')[1];
  const z1 = min(X.headZ(p1, 300), 1760 / (ft1 - p1.hy + 2.4 * p1.r));
  X.shot(SC, 0, c1, { label: '1a she walks barefoot on the blacktop (street_c wide, bare feet in view) (frame 0)', cam: push(0, c1, 810, (p1.hy - 1.3 * p1.r + ft1 + 0.15 * p1.r) / 2, z1 * 0.97, 1.04), people: [X.who('me', p1, [[T1, 'sw304', R1]])] });
  // ---------- 1b "and her feet got burned. Here's why." (bed_teen_a): flash-forward, on the bed edge, wincing ----------
  const BE = 'bed_teen_a', o2 = PS('sitChair', { seated: 1, furn: false, ex: 'worried' }), q2 = seated(BE, X.proj(BE, [-0.3, 0.54, -1.08]), 'hero', 'sw304', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 400);
  X.shot(BE, c1, c2, { label: '1b her feet got burned (flash-forward: on the bed edge, a pained face)', cam: push(c1, c2, p2.hx + 0.1 * p2.r, p2.hy + 1.2 * p2.r, z2 * 0.95, 1.05), people: [X.who('me', p2, [[c1 - 1, 'sw304', q2.o]])], fore: [layer(BE, 'mid')] });
  // ---------- 2a "She hops out of the car" (car_ps_lot): in the passenger seat she holds up her flip-flops ----------
  const CP = 'car_ps_lot', o3 = PS('winceHand', { at: 0.2, ex: 'worried' }), q3 = sit(CP, carRider(X, CP, 'hero', 1, 'sw304', o3)), p3 = q3.p, z3 = X.headZ(p3, 400);
  X.shot(CP, c2, c2b, { label: '2a she hops out of the car (parking-lot car, she winces, shoes off)', cam: push(c2, c2b, p3.hx + 0.1 * p3.r, p3.hy + 1.3 * p3.r, z3 * 0.96, 1.05), people: [X.who('me', p3, [[c2 - 1, 'sw304', q3.o]])] });
  // ---------- 2b "at a baking parking lot, no shoes on." (street_a, behind the hood): she stands, looking worried ----------
  const SA = 'street_a', o4 = PS('stand', { ex: 'worried' }), p4 = standOn(X, SA, 'hood', 'hero', 'sw304', o4, 1), z4 = X.headZ(p4, 430);
  X.shot(SA, c2b, c3, { label: '2b at a baking parking lot (street_a, behind the car hood, standing, worried)', cam: push(c2b, c3, p4.hx + 0.4 * p4.r, p4.hy + 1.2 * p4.r, z4 * 0.97, 1.05), people: [X.who('me', p4, [[c2b - 1, 'sw304', o4]])], fore: [layer(SA, 'car')] });
  // ---------- 3a [board] "The blacktop is way hotter than the air." ----------
  X.board(B.heatBoard, c3, c3b, { label: '3a board: two thermometers, the blacktop one shoots up past the air one', bg: '#FF8A3C', diagram: false, cam: X.KC(c3, [[c3, 540, 960, 1.0], [c3b, 540, 975, 1.05]], false) });
  // ---------- 3b "It burns her feet in seconds." (street_b): she jumps back, hands spread ----------
  const SB = 'street_b', o5 = PS('shocked', { ex: 'shocked' }), p5 = standOn(X, SB, 'walk', 'hero', 'sw304', o5, 1), z5 = X.headZ(p5, 430);
  X.shot(SB, c3b, c4, { label: '3b it burns her feet in seconds (street_b: she jumps back, hands spread)', cam: push(c3b, c4, p5.hx, p5.hy + 1.3 * p5.r, z5 * 0.97, 1.05), people: [X.who('me', p5, [[c3b - 1, 'sw304', o5]])] });
  // ---------- 4a "She yelps" (field_a): hands on her head, yelping ----------
  const FD = 'field_a', o6 = PS('handsOnHead', { at: 0.1, ex: 'shocked' }), p6 = standOn(X, FD, 'field', 'hero', 'sw304', o6, -1), z6 = X.headZ(p6, 400);
  X.shot(FD, c4, c4b, { label: '4a she yelps (field: hands on her head)', cam: push(c4, c4b, p6.hx + 0.2 * p6.r, p6.hy + 1.5 * p6.r, z6 * 0.97, 1.05), people: [X.who('me', p6, [[c4 - 1, 'sw304', o6]])] });
  // ---------- 4b "and hops from one foot to the other." (street_c, the curb): she hops, fists up ----------
  const o7 = PS('cheer', { ex: 'worried' }), p7 = standOn(X, SC, 'stroll', 'hero', 'sw304', o7, -1), z7 = X.headZ(p7, 400);
  X.shot(SC, c4b, c5, { label: '4b hops from one foot to the other (street_c on the sidewalk: she hops, fists up)', cam: push(c4b, c5, p7.hx + 0.1 * p7.r, p7.hy + 1.5 * p7.r, z7 * 0.97, 1.05), people: [X.who('me', p7, [[c4b - 1, 'sw304', { ...o7, still: 1 }]])] });
  // ---------- 5a "A stranger drops his jacket" (yard_b): a man holds his hands out, palms up, and his jacket falls past him ----------
  const YB = 'yard_b', o8m = PS('shrug', { at: 0.1, hold: 3, ex: 'curious' }), p8m = standOn(X, YB, 'cook', 'man', 'sw304', o8m, 1), z8 = X.headZ(p8m, 360), tJ = w(5, 'drops') - 0.1;
  const jacketShape = (g, r) => { g.beginPath(); g.ellipse(0, 0, 2.3 * r, 0.62 * r, 0, 0, 7); g.fillStyle = '#26407E'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
    for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 2.4 * r, 0.1 * r, 0.9 * r, 0.3 * r, s * 0.25, 0, 7); g.fillStyle = '#26407E'; g.fill(); g.stroke(); }
    g.strokeStyle = '#E8E4D8'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -0.5 * r); g.lineTo(0, 0.55 * r); g.stroke(); };
  const fall = (g, a, b, t) => { const k = (t - tJ) / 0.5; if (k <= 0 || k > 1.2) return; const r = p8m.r * 0.42, y = p8m.hy + 1.7 * p8m.r + 4.2 * p8m.r * k * k; g.save(); g.translate(p8m.hx + 1.55 * p8m.r, y); g.rotate(1.2 * k); jacketShape(g, r); g.restore(); };
  X.shot(YB, c5, c5b, { label: '5a a stranger drops his jacket (yard_b: the man holds his hands out and a navy jacket falls past him)', cam: push(c5, c5b, p8m.hx + 0.5 * p8m.r, p8m.hy + 1.5 * p8m.r, z8 * 0.97, 1.04),
    people: [X.who('man', p8m, [[c5 - 1, 'sw304', o8m]])], fore: [fall] });
  // ---------- 5b "on the ground so she can stand on it." (street_b, wide): she stands on the jacket on the ground, relieved ----------
  const o9 = PS('stand', { ex: 'happy' }), p9 = standOn(X, SB, 'curb', 'hero', 'sw304', o9, 1), z9 = min(X.headZ(p9, 280), 1760 / (pt(SB, 'curbFeet')[1] - p9.hy + 2.4 * p9.r)), ft9 = pt(SB, 'curbFeet')[1];
  const jacket = (g, a, b, t) => { const k = ss((t - c5b - 0.15) / 0.25); if (k <= 0) return; g.save(); g.translate(p9.hx, ft9 - 0.5 * p9.r); g.scale(k, k * 0.6); jacketShape(g, p9.r); g.restore(); };
  X.shot(SB, c5b, c6, { label: '5b she stands on the jacket on the ground (street_b wide, bare feet on the jacket, relieved)', cam: push(c5b, c6, p9.hx, (p9.hy - 1.3 * p9.r + ft9 + 0.5 * p9.r) / 2, z9 * 0.97, 1.03), people: [X.who('me', p9, [[c5b - 1, 'sw304', o9]])], fore: [jacket] });
  // ---------- 6a "By night, big blisters cover" (bed_teen_b): in bed, shoulders + arms above the blanket, wincing ----------
  const BB = 'bed_teen_b', o10 = PS('lieBed', { ex: 'worried' }), p10 = X.place(BB, 'lieHead', 'hero', 'sw304', o10, 0.25, 1), z10 = X.headZ(p10, 420);
  X.shot(BB, c6, c6b, { label: '6a by night, in bed (shoulders + arms above the blanket, wincing)', cam: push(c6, c6b, p10.hx + 0.5 * p10.r, p10.hy + 1.0 * p10.r, z10 * 0.97, 1.05),
    people: [{ ...X.who('me', p10, [[c6 - 1, 'sw304', o10]], { clipBelow: p10.hy + 1.5 * p10.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- 6b [board] "the bottoms of both feet." ----------
  X.board(B.solesBoard, c6b, c7, { label: '6b board: two bare soles from below, blisters bubble up one by one', bg: '#3C2A6A', diagram: false, cam: X.KC(c6b, [[c6b, 540, 960, 1.0], [c7, 540, 975, 1.05]], false) });
  // ---------- 7a "The doctor says they're second-degree burns," (clinic_c): she sits on the exam table, the doctor seated beside her talks ----------
  const KL = 'clinic_c', o11 = PS('sitChair', { seated: 1, furn: false, dangle: 1, ex: 'worried' }), o11d = PS('talk', { seated: 1, furn: false, beats: [0.3, 1.0, 1.7], ex: 'focus' }), q11 = seated(KL, 'patHip', 'hero', 'sw304', o11, 1), q11d = seated(KL, 'docHip', 'doc', 'sw304', o11d, -1), pP = q11.p, pDc = q11d.p;
  const z11 = min(X.headZ(pP, 300), 1080 / (abs(pDc.hx - pP.hx) + 4.6 * pP.r)), cx11 = (pP.hx - pP.r + pDc.hx + pDc.r) / 2, cy11 = (pP.hy + pDc.hy) / 2 + 1.0 * pP.r;
  X.shot(KL, c7, c7b, { label: "7a the doctor says they're second-degree burns (clinic: she sits on the table, the doctor seated beside her talks)", cam: X.KC(c7, [[c7, ...cc(cx11, cy11, z11 * 0.97)], [c7b, ...cc(cx11, cy11, z11 * 1.04)]]),
    people: [X.who('me', pP, [[c7 - 1, 'sw304', q11.o]]), X.who('doc', pDc, [[c7 - 1, 'sw304', q11d.o]])] });
  // ---------- 7b [board] "like she touched a hot stove." ----------
  X.board(B.stoveBoard, c7b, c8, { label: '7b board: a hand pulls back from a glowing stove burner', bg: '#4A5866', diagram: false, cam: X.KC(c7b, [[c7b, 540, 960, 1.0], [c8, 540, 975, 1.05]], false) });
  // ---------- 8a "For a week, she gets around" (living_a): on the couch, resting her feet ----------
  const LA = 'living_a', o12 = PS('sitCouch', { seated: 1, furn: false, ex: 'worried' }), q12 = seated(LA, 'couchHip', 'hero', 'sw304', o12, 1), p12 = q12.p, z12 = X.headZ(p12, 400);
  X.shot(LA, c8, c8b, { label: '8a for a week (living room: she sits on the couch, resting)', cam: push(c8, c8b, p12.hx - 0.2 * p12.r, p12.hy + 1.3 * p12.r, z12 * 0.95, 1.05), people: [X.who('me', p12, [[c8 - 1, 'sw304', q12.o]])], fore: [layer(LA, 'table')] });
  // ---------- 8b "on crutches." (hosp_h): crutches under both arms, swinging down the corridor ----------
  const HH = 'hosp_h', o13 = PS('crutches', { walk: 1, rate: 0.5, ex: 'determined' }), p13 = slide(standOn(X, HH, 'push', 'hero', 'sw304', o13, 1), 560), z13 = X.headZ(p13, 280);
  X.shot(HH, c8b, c9, { label: '8b on crutches (hosp_h corridor: swinging along on crutches)', cam: push(c8b, c9, p13.hx + 0.8 * p13.r, p13.hy + 2.6 * p13.r, z13 * 0.97, 1.05), people: [X.who('me', p13, [[c8b - 0.3, 'sw304', o13]])] });
  // ---------- 9a "Next summer, she wears" (living_c_party): W7p 12-20: the HERO (yellow tee, same cast), seated in the party armchair with a cup, happy (the friend in red was NOT her; yard->yard_w was SAME VIEW; a standing shot behind the couch showed her legs under it) ----------
  const YC = 'living_c_party', o14 = PS('holdCup', { seated: 1, furn: false, prop: 'cup', ex: 'happy' }), q14 = seated(YC, 'armHip', 'hero', 'sw304', o14, -1), p14 = q14.p, z14 = X.headZ(p14, 330);
  X.shot(YC, c9, c9b, { label: '9a next summer, a party (living_c_party: the hero, in her yellow tee, sits in the armchair with a cup, happy)', cam: X.KC(c9, [[c9, p14.hx, p14.hy + (960 - 800) / z14, z14 * 0.97], [c9b, p14.hx, p14.hy + (960 - 800) / (z14 * 1.04), z14 * 1.04]]), people: [X.who('me', p14, [[c9 - 1, 'sw304', q14.o]])], fore: [layer(YC, 'arm')] });
  // ---------- 9b THE PUNCHLINE "snow boots to the pool party." (yard_w, the lawn): she is BIG, in snow boots on bare legs, deadpan; a friend stares ----------
  const YW = 'yard_w', o15 = PS('shrug', { at: 0.1, hold: 3, ex: 'flat' }), o15f = PS('shocked', { at: 0.2, ex: 'shocked' });
  const p15 = standOn(X, YW, 'lawn', 'heroB', 'sw304', o15, 1), ft15 = pt(YW, 'lawnFeet')[1], p15f = slide(standOn(X, YW, 'lawn', 'fr2', 'sw304', o15f, -1), -2.5 * p15.r);
  const z15 = min(X.headZ(p15, 320), 1080 / (abs(p15f.hx - p15.hx) + 4.2 * p15.r), 1840 / (ft15 - p15.hy + 1.6 * p15.r));
  // fluffy white snow-boot cuffs on both boots (the rig draws the blue boots; the cuffs sit at the top of each shaft)
  const cuffs = (g, aa, bb, t) => { for (const n of ['B', 'F']) { const K = X.jointAt(p15, 'sw304', t - (c9b - 1), o15, 'K' + n), A = X.jointAt(p15, 'sw304', t - (c9b - 1), o15, 'A' + n), x = lerp(K[0], A[0], 0.56), y = lerp(K[1], A[1], 0.56), r = p15.sc;
    g.save(); g.translate(x, y); g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 3.5; for (const dx of [-8, -2.7, 2.7, 8]) { g.beginPath(); g.arc(dx * r, 0, 4.6 * r, 0, 7); g.fill(); g.stroke(); } g.beginPath(); g.arc(-8 * r, 0, 4.2 * r, 0, 7); g.arc(-2.7 * r, 0, 4.2 * r, 0, 7); g.arc(2.7 * r, 0, 4.2 * r, 0, 7); g.arc(8 * r, 0, 4.2 * r, 0, 7); g.fill(); g.restore(); } };
  X.shot(YW, c9b, END, { label: '9b PUNCHLINE: snow boots to the pool party (yard_w lawn: she is big in snow boots on bare legs, a friend stares)', cam: push(c9b, END, (p15.hx + p15f.hx) / 2, (p15.hy - 1.3 * p15.r + ft15 + 0.2 * p15.r) / 2, z15 * 0.98, 1.03),
    people: [X.who('fr2', p15f, [[c9b - 1, 'sw304', o15f]]), X.who('me', p15, [[c9b - 1, 'sw304', o15]])], fore: [cuffs] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['barefoot', 'burned', 'baking', 'hotter', 'burns', 'yelps', 'hops', 'jacket', 'blisters', 'second-degree', 'stove', 'crutches', 'snow', 'boots'], yAt: (t) => (t >= c9b ? 1180 : 1480), px: 70 });
  X.sf(w(3, 'burns') - 0.05, 'pop', -12); X.sf(w(4, 'yelps') - 0.05, 'boing', -12); X.sf(w(6, 'blisters') - 0.05, 'pop', -12); X.sf(w(7, 'stove') - 0.05, 'ding', -12); X.sf(w(9, 'boots') - 0.05, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c7, c7b, 'ward']] });
}
