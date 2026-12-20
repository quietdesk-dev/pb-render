// kit/wide/v3l320.js (W7i 12-20, K2/K3): s320 "What If You Ignored a Pinch in Your Chest". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face/lean), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. Models: v3l306.js, v3l292.js, v3l294.js, v3l289.js.
// Shots (who: pose): 1a field_a hero clutchChest (frame 0) | 1b er_adult_a hero lieBed (flash) | 2 class_a hero clutchChest (seated) | 3 living_a hero stand (a pained breath) | 4 street_c hero shrug |
//   5 yard_b hero handsOnHead | 6 street_b coach phoneCall + teammate shocked | 7 board lung | 8 er2_a hero sitChair (seated, bed) + doc talk | 9a field_a hero point + shoe ring | 9b field_a coach phoneCall + hero shrug BIG (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards320.js';
const ANG = ['field_a', 'er_adult_a', 'class_a', 'living_a', 'street_c', 'street_a', 'yard_b', 'clinic_c'];
const X = await S0('s320-ignored-a-chest-pinch', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.97 };   // a TEEN (class, soccer practice, coach): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#D23A30', pants: '#2A2E3A', shoe: '#FF7A1A' };
CAST.coach = { ...REAL_CAST.guyD, kind: 'jacket', top: '#2F6FD8', inner: '#F4F2EC', pants: '#2A2E3A' };   // an adult coach: beard + glasses, clearly older
CAST.tm = { ...REAL_CAST.guyE, beard: null, kind: 'tee', top: '#D23A30', pants: '#2A2E3A', s: 0.96 };
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw320 = (t, o = {}) => { const { sw = 0.2, amp = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1) + amp * 0.08 * sin(t * 9); P.lean += amp * 0.05 * sin(t * 7); return P; };
// a standing pose with only the face / head / lean changed: a pained breath each time he breathes in
ACTIONS.br320 = (t, o = {}) => { const P = ACTIONS.pose(t, { pose: 'stand' }); P.ex = 'worried'; P.head += 0.1; P.lean += 0.05 + 0.05 * sin(t * 3.2); P.mouth = 0.2; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const lift = (p, dy) => { if (p.y != null) p.y -= dy; p.hy -= dy; p.chest = [p.chest[0], p.chest[1] - dy]; p.belly = [p.belly[0], p.belly[1] - dy]; return p; };
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c3 = L0(3), c4 = L0(4), c5 = L0(5), c6 = L0(6), c7 = L0(7), c8 = L0(8), c9 = L0(9), c10 = w(9, 'coach') - 0.15;
  // ---------- 1a FRAME 0 "This guy ignored a chest pinch" (field_a): on the field he winces, both hands on his chest ----------
  const FD = 'field_a', o1 = PS('clutchChest', { at: 0.05, ex: 'worried', amp: 2.2 }), p1 = standOn(X, FD, 'field', 'hero', 'sw320', o1, 1), z1 = X.headZ(p1, 330);
  X.shot(FD, 0, c1, { label: '1a he winces on the soccer field, both hands on his chest (frame 0)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.6 * p1.r, z1 * 0.97, 1.05), people: [X.who('me', p1, [[-1, 'sw320', o1]])] });
  // ---------- 1b "and couldn't breathe. Here's why." (er_adult_a flash-forward): in the ER bed, gasping ----------
  const EA = 'er_adult_a', o2 = PS('lieBed', { ex: 'worried' }), p2 = X.place(EA, 'head', 'hero', 'sw320', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.shot(EA, c1, c2, { label: '1b and could not breathe (flash-forward: in the ER bed, gasping)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 0.7 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw320', o2]], { clipBelow: p2.hy + 1.15 * p2.r }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 2 "He feels a sharp pinch in his chest while sitting in class." (class_a): at his desk, a hand-press on his chest ----------
  const CA = 'class_a', o3 = PS('clutchChest', { seated: 1, furn: false, at: 0.5, ex: 'worried' }), q3 = (() => { const oo = { seated: 1, ...o3 }, p = X.place(CA, 'hip', 'hero', 'sw320', oo, 0.25, 1, { by: 'hip' }); lift(p, 0.9 * p.r); const q = { p, act: 'sw320', o: oo }; (SE[CA] = SE[CA] || []).push(clinicSeat(X, q)); return q; })(), p3 = q3.p, z3 = X.headZ(p3, 380);
  X.shot(CA, c2, c3, { label: '2 a sharp pinch in his chest in class (at his desk, hands on his chest)', cam: push(c2, c3, p3.hx + 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3 * 0.97, 1.05),
    people: [{ ...X.who('me', p3, [[c2 - 1, 'sw320', q3.o]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid')] });
  // ---------- 3 "It hurts more every time he breathes in." (living_a): standing at home, a pained breath ----------
  const LA = 'living_a', p4 = standOn(X, LA, 'floor', 'hero', 'br320', {}, -1), z4 = X.headZ(p4, 400);
  X.shot(LA, c3, c4, { label: '3 it hurts more with every breath (living room: he winces on each breath in)', cam: push(c3, c4, p4.hx - 0.3 * p4.r, p4.hy + 1.3 * p4.r, z4 * 0.97, 1.05), people: [X.who('me', p4, [[c3 - 1, 'br320', {}]])] });
  // ---------- 4a "He tells himself it's nothing" (street_c): shrugs it off ----------
  const c4b = w(4, 'and') - 0.05;
  const SC = 'street_c', o5 = PS('shrug', { ex: 'flat', hold: 1.2, at: 0.2 }), p5 = standOn(X, SC, 'walk', 'hero', 'sw320', o5, 1), z5 = X.headZ(p5, 420);
  X.shot(SC, c4, c4b, { label: '4a he shrugs it off, it is nothing (street, waist-up)', cam: push(c4, c4b, p5.hx + 0.2 * p5.r, p5.hy + 2.0 * p5.r, z5 * 0.9, 1.05), people: [X.who('me', p5, [[c4 - 1, 'sw320', o5]])] });
  // ---------- 4b "and goes to soccer practice anyway." (street_a, another street): he walks off, the camera follows ----------
  const SA = 'street_a', R4 = PS('walk', { rate: 0.3, ex: 'flat', swing: 0.2 }), T4 = c4b - 0.3, p5b = standOn(X, SA, 'side', 'hero', 'pose', R4, 1), z5b = X.headZ(p5b, 360);
  const d4 = (ACTIONS.pose(c5 - T4, R4).dx || 0) * p5b.f * p5b.sc, sh4 = 760 - 0.5 * d4 - p5b.hx; slide(p5b, sh4);
  const hx4 = (t) => { const J = X.jointAt(p5b, 'pose', t - T4, R4, 'Hd'), d = (ACTIONS.pose(t - T4, R4).dx || 0) * p5b.f * p5b.sc; return J[0] + d; };
  const cx4 = (t) => max(540 / z5b + 10, min(1620 - 540 / z5b - 10, hx4(t) + 0.3 * p5b.r)), kf4 = []; for (let t = c4b; t < c5; t += 0.3) kf4.push([t, cx4(t), p5b.hy + 1.9 * p5b.r, z5b * 0.97]); kf4.push([c5, cx4(c5), p5b.hy + 1.9 * p5b.r, z5b * 0.99]);
  X.shot(SA, c4b, c5, { label: '4b he walks off to practice (another street, he walks, camera follows)', cam: X.KC(c4b, kf4), people: [X.who('me', p5b, [[T4, 'pose', R4]])] });
  // ---------- 5 "By the end, he's gasping and can't catch his breath." (yard_b): hands on his head, gasping ----------
  const YB = 'yard_b', o6 = PS('clutchStomach', { at: 0.2, ex: 'worried' }), p6 = standOn(X, YB, 'cook', 'hero', 'sw320', o6, -1), z6 = X.headZ(p6, 360);
  X.shot(YB, c5, c6, { label: '5 gasping, cannot catch his breath (yard, hands on his head)', cam: push(c5, c6, p6.hx + 0.3 * p6.r, p6.hy + 1.5 * p6.r, z6 * 0.97, 1.05), people: [X.who('me', p6, [[c5 - 1, 'sw320', o6]])] });
  // ---------- 6 "His coach calls an ambulance." (field_a, wide): the coach has the phone at his ear on the soccer field, a teammate shocked ----------
  const o7 = PS('phoneCall', { at: 0.1, ex: 'worried' }), o7t = PS('shocked', { at: 0.2, ex: 'shocked' }), p7 = slide(standOn(X, FD, 'field', 'coach', 'sw320', o7, 1), 330), p7t = slide(standOn(X, FD, 'field', 'tm', 'sw320', o7t, -1), 330 - 2.6 * p7.r);
  const z7 = min(X.headZ(p7, 300), 1080 / (abs(p7.hx - p7t.hx) + 6.0 * p7.r)), cx7 = max(540 / z7 + 10, min(1620 - 540 / z7 - 10, (p7.hx + p7t.hx) / 2));
  X.shot(FD, c6, c7, { label: '6 his coach calls an ambulance (soccer field, wide: phone at his ear, a teammate shocked)', cam: push(c6, c7, cx7, min(p7.hy + 1.6 * p7.r, 2880 - 960 / (z7 * 0.97) - 12), z7 * 0.97, 1.0),
    people: [X.who('tm', p7t, [[c6 - 1, 'sw320', o7t]]), X.who('coach', p7, [[c6 - 1, 'sw320', o7]])] });
  // ---------- 7 [board] "At the ER, the x-ray shows one of his lungs has collapsed." ----------
  X.board(B.lungBoard, c7, c8, { label: '7 board: x-ray, one lung sags small', bg: '#0C2A55', diagram: false, cam: X.KC(c7, [[c7, 540, 960, 1.0], [c8, 540, 975, 1.05]], false) });
  // ---------- 8 "The doctor says it happens out of nowhere, mostly to tall, thin guys." (clinic_c): he sits on the exam table, the doctor sits and talks (both full body) ----------
  const CC = 'clinic_c', o8 = PS('sitChair', { seated: 1, furn: false, dangle: 1, at: 0.1, ex: 'worried' }), o8d = PS('talk', { seated: 1, furn: false, beats: [0.5, 1.4, 2.4], at: 0.1, ex: 'focus' }), q8 = seated(CC, 'patHip', 'hero', 'sw320', o8, 1), p8 = q8.p, q8d = seated(CC, 'docHip', 'doc', 'sw320', o8d, -1), pD = q8d.p;
  const z8 = min(X.headZ(p8, 300), 1080 / (abs(p8.hx - pD.hx) + 3.2 * p8.r)), cx8 = (p8.hx + pD.hx) / 2, cy8 = max(960 / z8, (p8.hy + pD.hy) / 2 + 0.7 * p8.r);
  X.shot(CC, c8, c9, { label: '8 the doctor says it happens to tall, thin guys (clinic: he sits on the exam table, the doctor sits and talks)', cam: push(c8, c9, cx8, cy8, z8 * 0.98, 1.05),
    people: [X.who('doc', pD, [[c8 - 1, 'sw320', q8d.o]]), X.who('me', p8, [[c8 - 1, 'sw320', q8.o]])] });
  // ---------- 9a "The next day, he says his shoe feels funny." (field_a): hero BIG, points down; a ring shows the shoe ----------
  const o9 = PS('point', { at: 0.15, ex: 'flat' }), p9 = slide(standOn(X, FD, 'field', 'hero', 'sw320', o9, 1), -150), z9 = X.headZ(p9, 270), ft = pt(FD, 'fieldFeet');
  const ring = (px) => (g, a, b, t) => { const k = ss((t - c9 - 0.9) / 0.25); if (k <= 0) return; const r = 1.45 * px.r, cx = px.hx + 2.6 * px.r, cy = ft[1] - 3.2 * px.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.clip(); B.ringShoe(g, r * 0.93, t); g.restore(); g.restore(); };
  X.shot(FD, c9, c10, { label: '9a he says his shoe feels funny (field, hero BIG pointing at his shoe; a ring shows the orange shoe)', cam: push(c9, c10, p9.hx + 0.8 * p9.r, p9.hy + 3.4 * p9.r, z9 * 0.97, 1.03),
    people: [X.who('me', p9, [[c9 - 1, 'sw320', o9]])], fore: [ring(p9)] });
  // ---------- 9b THE PUNCHLINE "The coach calls an ambulance anyway." (field_a): the coach is on the phone AGAIN, he stands there deadpan, BIG ----------
  const o10 = PS('shrug', { at: 0.1, hold: 3, ex: 'flat' }), o10c = PS('phoneCall', { at: 0.15, ex: 'worried' }), p10 = slide(standOn(X, FD, 'field', 'hero', 'sw320', o10, -1), 2.3 * 100), p10c = slide(standOn(X, FD, 'field', 'coach', 'sw320', o10c, 1), -2.3 * 100);
  const z10 = min(X.headZ(p10, 280), 1080 / (abs(p10.hx - p10c.hx) + 4.2 * p10.r));
  X.shot(FD, c10, END, { label: '9b PUNCHLINE: the coach calls an ambulance anyway (field: coach on the phone, the hero deadpan next to him, big)', cam: push(c10, END, (p10.hx + p10c.hx) / 2, p10.hy + 1.9 * p10.r, z10 * 0.96, 1.03),
    people: [X.who('coach', p10c, [[c10 - 1, 'sw320', o10c]]), X.who('me', p10, [[c10 - 1, 'sw320', o10]])] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['pinch', 'chest', 'breathe', 'sharp', 'gasping', 'ambulance', 'collapsed', 'x-ray', 'shoe', 'funny'], yAt: (t) => (t >= c10 ? 1560 : 1480) });
  X.sf(w(2, 'sharp'), 'pop', -12); X.sf(w(5, 'gasping'), 'thump', -10); X.sf(w(7, 'collapsed'), 'ding', -12); X.sf(w(9, 'funny'), 'boing', -12);
  return X.done({ music: { t0: 0, t1: c10 }, beds: [[c8, c9, 'ward']] });
}
