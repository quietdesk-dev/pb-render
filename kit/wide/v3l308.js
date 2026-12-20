// kit/wide/v3l308.js (W7q 12-20, K2/K3): s308 "What If You Used Nasal Spray Every Day". Poses ONLY from the K2/K3 pose kit (the wrapper changes only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. A TEEN hero (his mom drives him); the mom is clearly older. Models: v3l313.js, v3l320.js, v3l305.js.
// Shots (who: pose): 1a bath_m hero drink (spray at the nose, frame 0) | 1b bed_teen_a hero holdCup (a tissue, stuffed) | 2a kitchen_b hero sitChair (stuffy) | 2b living_b hero drink (spray, relief) |
//   3 class_a hero holdUp -> drink -> drink (sprays again, then again) | 4 board nose passage | 5a bed_teen_b hero lieBed (asleep, mouth open) | 5b bed_teen_a_dark hero handsThroat (sore throat) |
//   6a car_s mom drive | 6b car_ps hero holdCup (tissue) | 7a clinic_c hero sitChair + doc talk | 7b clinic_b doc holdUp spray + head shake | 8a living_a hero armsCrossed (tissue pile) |
//   8b class_b hero thinking | 9a bed_teen_b_dark hero lieBed (smiling, mouth closed) | 9b board his face, air flows in through his nose (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carRider, carDriver, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards308.js';
const ANG = ['bath_m', 'bed_teen_a', 'kitchen_b', 'living_b', 'class_a', 'bed_teen_b', 'bed_teen_a_dark', 'car_s', 'car_ps', 'clinic_c', 'clinic_b', 'living_a', 'class_b', 'bed_teen_b_dark'];
const X = await S0('s308-used-nasal-spray-daily', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.97 };   // a TEEN (his mom drives him): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#3FA37A', pants: '#2F3A5A' };
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: '#B9B4AC', brow: '#8E8A84', hair: 'long', age: 1, kind: 'sweater', top: '#8A5AB8', pants: '#3A3F5A', s: 1.04 };   // his mom: his skin, gray hair, clearly older
CAST.doc = { ...REAL_CAST.docA, kind: 'coat' };
const PS = (pose, o = {}) => ({ pose, ...o });
// the wrapper: only face / head (a small sway, an optional head shake, an optional open mouth)
ACTIONS.sw308 = (t, o = {}) => { const { sw = 0.2, hd = 0, shake = null, mouth = null, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1) + hd; if (shake != null) P.head += 0.16 * sin((t - shake) * 10) * ss((t - shake) / 0.15); if (mouth != null) P.mouth = mouth; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.06) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  // a spray puff at the nostril while the hand holds the bottle at the nose (the drink pose: up 0.5 s, the sip, down 0.5 s)
  const puff = (p, act, o, tKey, at, sip) => (g, tl, v, t) => { const u = t - tKey, k = ss((u - at - 0.4) / 0.12) * (1 - ss((u - at - 0.5 - sip) / 0.15)); if (k <= 0) return; const H = X.jointAt(p, act, u, o, 'Hd'), r = p.rh || p.r; B.mistFx(g, H[0] + 0.12 * r, H[1] + 0.52 * r, r, k, t); };
  // ---- cut times (absolute seconds, on words) ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c2b = w(2, 'and') - 0.05, c3 = L0(3), c4 = L0(4), c5 = L0(5), c5b = w(5, 'wakes') - 0.05, c6 = L0(6), c6b = w(6, 'him') - 0.05, c7 = L0(7), c7b = w(7, 'itself') - 0.05,
    c8 = L0(8), c8b = w(8, 'worse') - 0.05, c9 = L0(9), c9b = w(9, 'breathing') - 0.05;
  // ---------- 1a FRAME 0 "This guy used nasal spray daily" (bath_m): at the mirror he sprays his nose ----------
  const BM = 'bath_m', k1 = -0.3, o1 = PS('drink', { prop: 'spray308', at: 0, sip: 1.0, tipA: 0, ex: 'focus', sw: 0.4 }), p1 = standOn(X, BM, 'mir', 'hero', 'sw308', o1, 1), z1 = X.headZ(p1, 330);
  X.shot(BM, 0, c1, { label: '1a he used nasal spray daily (frame 0: bathroom mirror, the blue spray bottle at his nose, a puff)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.5 * p1.r, z1 * 0.97, 1.05),
    people: [X.who('me', p1, [[k1, 'sw308', o1]])], fore: [layer(BM, 'vanity')] });
  X.tops(0, c1, [puff(p1, 'sw308', o1, k1, 0, 1.0)]);
  // ---------- 1b "and his nose quit. Here's why." (bed_teen_a): on the bed edge, a tissue at his chest, mouth open, stuffed up ----------
  const BA = 'bed_teen_a', o2 = PS('holdCup', { prop: 'tissue308', seated: 1, furn: false, at: 0.1, ex: 'tired', sw: 0.5, mouth: 0.3 }), q2 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw308', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 320);
  X.shot(BA, c1, c2, { label: '1b and his nose quit (bed edge: a tissue in his hand, mouth open, stuffed up)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 1.3 * p2.r, z2 * 0.97, 1.05),
    people: [X.who('me', p2, [[c1 - 1, 'sw308', q2.o]])], fore: [layer(BA, 'mid')] });
  // ---------- 2a "He gets a stuffy nose," (kitchen_b): at the table, tired, mouth open ----------
  const KB = 'kitchen_b', o3 = PS('sitChair', { seated: 1, furn: false, ex: 'tired', sw: 0.5, mouth: 0.3 }), q3 = seated(KB, 'seatHip', 'hero', 'sw308', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 320);
  X.shot(KB, c2, c2b, { label: '2a he gets a stuffy nose (kitchen table, tired, mouth open)', cam: push(c2, c2b, p3.hx + 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3 * 0.97, 1.05),
    people: [X.who('me', p3, [[c2 - 1, 'sw308', q3.o]])] });
  // ---------- 2b "and the spray clears it fast." (living_b): standing behind the couch he sprays and breathes in, relieved ----------
  const LB = 'living_b', k4 = c2b - 0.3, o4 = PS('drink', { prop: 'spray308', at: 0, sip: 0.7, tipA: 0, ex: 'happy', sw: 0.4 }), p4 = standOn(X, LB, 'behind', 'hero', 'sw308', o4, 1), z4 = X.headZ(p4, 330);
  X.shot(LB, c2b, c3, { label: '2b and the spray clears it fast (behind the couch: he sprays, relieved)', cam: push(c2b, c3, p4.hx + 0.2 * p4.r, p4.hy + 1.3 * p4.r, z4 * 0.97, 1.05),
    people: [X.who('me', p4, [[k4, 'sw308', o4]])], fore: [layer(LB, 'couch')] });
  X.tops(c2b, c3, [puff(p4, 'sw308', o4, k4, 0, 0.7)]);
  // ---------- 3 "It wears off, so he sprays again, then again." (class_a): holds the bottle up, then two more sprays ----------
  const CA = 'class_a', o5a = PS('holdUp', { prop: 'sprayHeld308', seated: 1, furn: false, at: 0.05, ex: 'worried', sw: 0.4 }), o5 = PS('drink', { prop: 'spray308', seated: 1, furn: false, at: 0, sip: 0.25, tipA: 0, ex: 'focus', sw: 0.3 }),
    q5 = seated(CA, 'hip', 'hero', 'sw308', o5a, 1), p5 = q5.p, z5 = X.headZ(p5, 320), tS1 = w(3, 'sprays') - 0.45, tS2 = w(3, 'then') - 0.45;
  X.shot(CA, c3, c4, { label: '3 it wears off, so he sprays again, then again (class: the bottle up, then two sprays at his desk)', cam: push(c3, c4, p5.hx + 0.2 * p5.r, p5.hy + 1.3 * p5.r, z5 * 0.97, 1.05),
    people: [{ ...X.who('me', p5, [[c3 - 1, 'sw308', q5.o], [tS1, 'sw308', { ...o5, seated: 1 }], [tS2, 'sw308', { ...o5, seated: 1 }]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid')] });
  X.tops(tS1, c4, [puff(p5, 'sw308', { ...o5, seated: 1 }, tS1, 0, 0.25), puff(p5, 'sw308', { ...o5, seated: 1 }, tS2, 0, 0.25)]);
  // ---------- 4 [board] "After a week, his nose stuffs shut the second the spray fades." ----------
  X.board(B.noseBoard308, c4, c5, { label: '4 board: 7 spray days tick on, the mist opens the nose passage, the mist fades, the lining swells and shuts it, the air bounces off', bg: '#EFA98C', diagram: false, o: { skin: HE.skin }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 985, 1.06]], false) });
  // ---------- 5a "He sleeps with his mouth open" (bed_teen_b): asleep in bed, mouth open ----------
  const BB = 'bed_teen_b', o6 = PS('lieBed', { ex: 'asleep', sw: 0.2, mouth: 0.5 }), p6 = X.place(BB, 'lieHead', 'hero', 'sw308', o6, 0.25, 1), z6 = X.headZ(p6, 330);
  X.shot(BB, c5, c5b, { label: '5a he sleeps with his mouth open (in bed, eyes closed, mouth open)', cam: push(c5, c5b, p6.hx + 0.4 * p6.r, p6.hy + 0.8 * p6.r, z6 * 0.97, 1.05),
    people: [{ ...X.who('me', p6, [[c5 - 1, 'sw308', o6]], { clipBelow: p6.hy + 1.5 * p6.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- 5b "and wakes up with a sore throat." (bed_teen_a_dark): sits up on the bed edge, hands at his throat ----------
  const BS = 'bed_teen_a_dark', o7 = PS('handsThroat', { seated: 1, furn: false, at: 0.1, ex: 'pain', sw: 0.3 }), q7 = seated(BS, X.proj(BS, [-0.3, 0.54, -1.08]), 'hero', 'sw308', o7, 1), p7 = q7.p, z7 = X.headZ(p7, 330);
  X.shot(BS, c5b, c6, { label: '5b and wakes up with a sore throat (dark bedroom, bed edge: hands at his throat, wincing)', cam: push(c5b, c6, p7.hx + 0.4 * p7.r, p7.hy + 1.3 * p7.r, z7 * 0.97, 1.05),
    people: [X.who('me', p7, [[c5b - 1, 'sw308', q7.o]])], fore: [layer(BS, 'mid')] });
  // ---------- 6a "His mom takes" (car_s): mom at the wheel in profile ----------
  const CS = 'car_s', qS = sit(CS, carDriver(X, CS, 'mom', 1, { steer: 0.4, ex: 'worried' })), pS = qS.p, z8 = X.headZ(pS, 320);
  X.shot(CS, c6, c6b, { label: '6a his mom takes (car: mom at the wheel in profile)', cam: push(c6, c6b, pS.hx + 0.9 * pS.r * pS.f, pS.hy + 1.5 * pS.r, z8 * 0.98, 1.05), people: [X.who('mom', pS, [[c6 - 1, qS.act, qS.o]])], fore: [layer(CS, 'console')] });
  // ---------- 6b "him to the doctor." (car_ps): he rides in the passenger seat, a tissue in his hand, tired ----------
  const CP = 'car_ps', o9 = PS('holdCup', { prop: 'tissue308', furn: false, at: 0.1, ex: 'tired', sw: 0.3, mouth: 0.3 }), q9 = carRider(X, CP, 'hero', 1, 'sw308', o9), p9 = q9.p, z9 = X.headZ(p9, 320);
  (SE[CP] = SE[CP] || []).push(carSeat(X, q9));
  X.shot(CP, c6b, c7, { label: '6b him to the doctor (car: passenger seat, a tissue in his hand, tired)', cam: push(c6b, c7, p9.hx + 0.1 * p9.r, p9.hy + 1.3 * p9.r, z9 * 0.96, 1.06), people: [X.who('me', p9, [[c6b - 1, 'sw308', q9.o]])] });
  // ---------- 7a "The doctor says" (clinic_c): he sits on the exam table, the doctor sits and talks ----------
  const CC = 'clinic_c', o10 = PS('sitChair', { seated: 1, furn: false, dangle: 1, at: 0.1, ex: 'worried', sw: 0.3 }), o10d = PS('talk', { seated: 1, furn: false, beats: [0.5, 1.4], at: 0.1, ex: 'focus' }),
    q10 = seated(CC, 'patHip', 'hero', 'sw308', o10, 1), p10 = q10.p, q10d = seated(CC, 'docHip', 'doc', 'sw308', o10d, -1), pD = q10d.p;
  const z10 = min(X.headZ(p10, 300), 1080 / (abs(p10.hx - pD.hx) + 3.2 * p10.r)), cx10 = (p10.hx + pD.hx) / 2, cy10 = max(960 / z10, (p10.hy + pD.hy) / 2 + 0.7 * p10.r);
  X.shot(CC, c7, c7b, { label: '7a the doctor says (clinic: he sits on the exam table, the doctor sits and talks)', cam: push(c7, c7b, cx10, cy10, z10 * 0.98, 1.05),
    people: [X.who('doc', pD, [[c7 - 1, 'sw308', q10d.o]]), X.who('me', p10, [[c7 - 1, 'sw308', q10.o]])] });
  // ---------- 7b "the spray itself is now causing the stuffy nose." (clinic_b): the doctor on her stool holds the spray bottle up and shakes his head ----------
  const KA = 'clinic_b', o11 = PS('holdUp', { prop: 'sprayHeld308', seated: 1, furn: false, at: 0.1, ex: 'worried', shake: 0.7 }), q11 = seated(KA, 'docHip', 'doc', 'sw308', o11, -1), p11 = q11.p, z11 = X.headZ(p11, 330);
  X.shot(KA, c7b, c8, { label: '7b the spray itself is now causing the stuffy nose (clinic: the doctor on his stool holds the spray bottle up and shakes his head)', cam: push(c7b, c8, p11.hx + 0.5 * p11.r, p11.hy + 1.6 * p11.r, z11 * 0.95, 1.06),
    people: [X.who('doc', p11, [[c7b - 1, 'sw308', q11.o]])] });
  // ---------- 8a "Quitting cold turkey" (living_a): on the couch, arms crossed, sniffling, a pile of used tissues on the table ----------
  const LA = 'living_a', o12 = PS('armsCrossed', { seated: 1, furn: false, at: 0.1, ex: 'tired', sw: 0.5, mouth: 0.25 }), q12 = seated(LA, 'couchHip', 'hero', 'sw308', o12, 1), p12 = q12.p, z12 = X.headZ(p12, 320);
  const tb = pt(LA, 'tableTop'), pile = (g, a, b, t) => { const s = 0.5 * p12.r, k = ss((t - c8) / 0.3); for (let i = 0; i < 6; i++) { const x = tb[0] + (i - 2.5) * 0.85 * s, y = tb[1] - (0.5 + 0.5 * (i % 2)) * s - 0.15 * s * (i % 3); g.save(); g.globalAlpha = k; g.fillStyle = '#FFFFFF'; g.strokeStyle = 'rgba(40,40,70,0.7)'; g.lineWidth = 0.1 * s; g.beginPath();
    for (let j = 0; j < 9; j++) { const a2 = j / 9 * PI * 2, r = s * (0.9 + 0.15 * sin(j * 2.7 + i)); g.lineTo(x + cos(a2) * r, y + sin(a2) * r * 0.8); } g.closePath(); g.fill(); g.stroke(); g.restore(); } };
  X.shot(LA, c8, c8b, { label: '8a quitting cold turkey (living room: on the couch, arms crossed, sniffling, used tissues piled on the table)', cam: push(c8, c8b, p12.hx + 0.6 * p12.r, p12.hy + 1.6 * p12.r, z12 * 0.9, 1.05),
    people: [X.who('me', p12, [[c8 - 1, 'sw308', q12.o]])], fore: [layer(LA, 'table'), pile] });
  // ---------- 8b "makes it worse for a few days." (class_b): at school he sits miserable, hand at his chin ----------
  const CB = 'class_b', o13 = PS('thinking', { seated: 1, furn: false, at: 0.1, ex: 'pain', sw: 0.4, mouth: 0.3 }), q13 = seated(CB, [pt(CB, 'hip')[0], pt(CB, 'hip')[1] - 260, ppm(CB, 'hip')], 'hero', 'sw308', o13, 1), p13 = q13.p, z13 = X.headZ(p13, 330);
  X.shot(CB, c8b, c9, { label: '8b makes it worse for a few days (class, the other side: he sits miserable, hand at his chin)', cam: push(c8b, c9, p13.hx + 0.6 * p13.r, p13.hy + 1.2 * p13.r, z13 * 0.95, 1.06),
    people: [{ ...X.who('me', p13, [[c8b - 1, 'sw308', q13.o]], { clipBelow: 2450 }), yaw: 0.3 }], fore: [layer(CB, 'mid')] });
  // ---------- 9a "That night, he lies in bed" (bed_teen_b_dark, wide): in bed in the dark, calm, mouth closed ----------
  const BD = 'bed_teen_b_dark', o14 = PS('lieBed', { ex: 'happy', sw: 0.2, mouth: 0 }), p14 = X.place(BD, 'lieHead', 'hero', 'sw308', o14, 0.25, 1), z14 = X.headZ(p14, 270);
  X.shot(BD, c9, c9b, { label: '9a that night he lies in bed (dark bedroom, wide: in bed, calm, mouth closed)', cam: X.KC(c9, [[c9, ...cc(p14.hx + 0.3 * p14.r, p14.hy + 1.2 * p14.r, z14 * 0.9)], [c9b, ...cc(p14.hx + 0.3 * p14.r, p14.hy + 1.2 * p14.r, z14 * 0.95)]]),
    people: [{ ...X.who('me', p14, [[c9 - 1, 'sw308', o14]], { clipBelow: p14.hy + 1.5 * p14.r }), front: true }], fore: [layer(BD, 'blanket')] });
  // ---------- 9b THE PUNCHLINE "breathing through his nose, just because he can." (board): his face BIG, eyes closed, smiling, air flows in through his nose ----------
  X.board(B.faceBoard308, c9b, END, { label: '9b PUNCHLINE: breathing through his nose, just because he can (his face BIG on the pillow, smiling, clear air lines flow in through his nose)', bg: '#0C1233', diagram: false, o: { skin: HE.skin, hair: HE.hairCol || '#1A1416' }, cam: X.KC(c9b, [[c9b, 540, 960, 1.0], [END, 540, 1000, 1.08]], false) });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['nasal', 'spray', 'quit', 'stuffy', 'week', 'shut', 'sore', 'doctor', 'cold', 'turkey', 'nose', 'breathing', 'can'], yAt: (t) => (t >= c9b ? 1560 : 1480) });
  X.sf(w(2, 'clears') - 0.05, 'pop', -13); X.sf(w(4, 'shut') - 0.1, 'thump', -11); X.sf(w(7, 'causing') - 0.1, 'ding', -13); X.sf(w(9, 'because'), 'ding', -14);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c7, c8, 'ward']] });
}
