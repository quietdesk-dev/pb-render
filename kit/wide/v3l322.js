// kit/wide/v3l322.js (W7t 12-20, K2/K3): s322 "What If You Ignored a Blister". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. TEEN hero (guyB, blond quiff, orange sneakers); doctor = docB (a woman, clearly different); little brother = kidA in the hero's skin + blond hair.
// Models: v3l307.js, v3l321.js, v3l320.js, v3l303.js (walk follow), v3l262.js (IV bag). Heel / red heel / leg = zoom RINGS (art in boards322.js), never a pose.
// Shots (who: pose): 1a class_a hero winceHand seated (frame 0) | 1b er2_a hero sitChair (flash-forward) | 2a bed_teen_a hero holdUp new shoes | 2b street_b hero carryBags (mall bags) | 3a bath_m hero tieShoe + blister ring |
//   3b kitchen_b hero sitChair + pop ring | 4 street_c hero walk (follow) | 5a bath_w hero stand + red heel ring | 5b hall_b hero shocked | 6a bed_teen_b hero lieBed | 6b living_a hero sitCouch + leg ring |
//   7a clinic_c hero sitChair + doc talk | 7b board skin | 8a er_adult_b hero lieBed + IV | 8b hosp_h hero stand + IV pole | 9a yard_b hero walk | 9b living_b brother shrug (asks) + hero holdUp shoes BIG (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards322.js';
const ANG = ['class_a', 'er2_a', 'bed_teen_a', 'street_b', 'bath_m', 'kitchen_b', 'street_c', 'bath_w', 'hall_b', 'bed_teen_b', 'living_a', 'clinic_c', 'er_adult_b', 'hosp_h', 'yard_b', 'living_b'];
const X = await S0('s322-ignored-a-blister', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyB, kind: 'tee', top: '#2F8FD8', pants: '#2F3A5A', shoe: '#FF7A1A', s: 0.97 };   // a TEEN (school): no beard, no glasses, no bald head
CAST.hero = HE;
CAST.doc = { ...REAL_CAST.docB };
CAST.bro = { ...REAL_CAST.kidA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.brow, freckles: 0 };   // the hero's little brother: same skin + hair colour, clearly smaller
const PS = (pose, o = {}) => ({ pose, ...o });
const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
const lift = (p, dy) => { if (p.y != null) p.y -= dy; p.hy -= dy; p.chest = [p.chest[0], p.chest[1] - dy]; p.belly = [p.belly[0], p.belly[1] - dy]; return p; };
ACTIONS.sw322 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, mouth = null, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; if (mouth != null) P.mouth = mouth; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.04) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  // a zoom ring above the hero's head (right of centre): art(g, r, t); the ring's centre is placed from the camera at the shot's start (a tiny push does not move it off the head)
  const ring = (art, t0, p, cam, off = 1.9) => (g, tl, v, t) => { const k = ss((t - t0 - 0.35) / 0.25); if (k <= 0) return; const r = 1.4 * p.r, cx = cam[0] + off * p.r, cy = cam[1] - 960 / cam[2] + r + 0.5 * p.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.clip(); art(g, r * 0.93, t - t0); g.restore(); g.restore(); };
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c2b = w(2, 'and') - 0.05, c3 = L0(3), c3b = w(3, 'and') - 0.05, c4 = L0(4), c5 = L0(5), c5b = w(5, 'hot') - 0.05, c6 = L0(6), c6b = w(6, 'and') - 0.05, c7 = L0(7), c7b = w(7, 'infection') - 0.1, c8 = L0(8), c8b = w(8, 'through') - 0.05, c9 = L0(9), c9b = w(9, 'little') - 0.05;
  // ---------- 1a FRAME 0 "This guy ignored a blister" (class_a): at his desk, wincing, one hand shaking, the other holds its wrist ----------
  const CA = 'class_a', o1 = PS('winceHand', { seated: 1, furn: false, at: -0.3, ex: 'pain', sw: 0.5 }), q1 = (() => { const oo = { seated: 1, ...o1 }, p = X.place(CA, 'hip', 'hero', 'sw322', oo, 0.25, 1, { by: 'hip' }); lift(p, 0.9 * p.r); const q = { p, act: 'sw322', o: oo }; (SE[CA] = SE[CA] || []).push(clinicSeat(X, q)); return q; })(), p1 = q1.p, z1 = X.headZ(p1, 320);
  X.shot(CA, 0, c1, { label: '1a he ignored a blister (frame 0: class, he winces at his desk, one hand shaking)', cam: push(0, c1, p1.hx + 0.3 * p1.r, p1.hy + 1.5 * p1.r, z1, 1.04),
    people: [{ ...X.who('me', p1, [[-1, 'sw322', q1.o]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid')] });
  // ---------- 1b "and landed in the hospital. Here's why." (er2_a, flash-forward): he sits on the ER bed, scared ----------
  const EA = 'er2_a', o2 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'scared', sw: 0.6 }), q20 = X.place(EA, 'head', 'hero', 'sw322', o2, 0.25, 1), hd2 = pt(EA, 'head'), p2 = X.place(EA, [hd2[0] - 0.4 * q20.r, hd2[1] - 1.7 * q20.r, ppm(EA, 'head')], 'hero', 'sw322', o2, 0.25, 1), z2 = X.headZ(p2, 300);
  (SE[EA] = SE[EA] || []).push(clinicSeat(X, { p: p2, act: 'sw322', o: o2 }));
  X.shot(EA, c1, c2, { label: '1b and landed in the hospital (flash-forward: on the ER bed, scared)', cam: push(c1, c2, p2.hx + 0.3 * p2.r, p2.hy + 1.3 * p2.r, z2, 1.04),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw322', o2]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 2a "He gets new shoes" (bed_teen_a): he holds up the new orange sneakers, happy ----------
  const BA = 'bed_teen_a', o3 = PS('holdUp', { prop: 'shoes322', at: 0.05, ex: 'happy', sw: 0.3 }), p3 = X.place(BA, 'head', 'hero', 'sw322', o3, 0.25, 1), z3 = X.headZ(p3, 300);
  X.shot(BA, c2, c2b, { label: '2a he gets new shoes (bedroom: he holds up the new orange sneakers, happy)', cam: push(c2, c2b, p3.hx + 0.2 * p3.r, p3.hy + 1.5 * p3.r, z3, 1.04), people: [X.who('me', p3, [[c2 - 1, 'sw322', o3]])], fore: [layer(BA, 'mid')] });
  // ---------- 2b "and wears them to the mall all day." (street_b): shopping bags in both hands, happy ----------
  const SB = 'street_b', o4 = PS('carryBags', { n: 2, ex: 'happy', sw: 0.3 }), p4 = standOn(X, SB, 'walk', 'hero', 'sw322', o4, -1), z4 = X.headZ(p4, 320);
  X.shot(SB, c2b, c3, { label: '2b wears them to the mall all day (street: shopping bags in both hands)', cam: push(c2b, c3, p4.hx + 0.2 * p4.r, p4.hy + 2.0 * p4.r, z4 * 0.9, 1.05), people: [X.who('me', p4, [[c2b - 1, 'sw322', o4]])] });
  // ---------- 3a "A blister forms on his heel," (bath_m): one knee down at the shoe, a ring shows the blister growing ----------
  const BM = 'bath_m', o5 = PS('tieShoe', { at: 0.1, ex: 'focus', sw: 0.2 }), p5 = standOn(X, BM, 'mid', 'hero', 'sw322', o5, 1), z5 = X.headZ(p5, 270), cam5 = cc(p5.hx + 0.3 * p5.r, p5.hy + 1.8 * p5.r, z5 * 0.9);
  X.shot(BM, c3, c3b, { label: '3a a blister forms on his heel (bathroom: one knee down at the shoe; a ring shows the blister growing)', cam: push(c3, c3b, cam5[0], cam5[1], cam5[2], 1.03), people: [X.who('me', p5, [[c3 - 1, 'sw322', o5]])], fore: [ring(B.blisterRing, c3, p5, cam5, 2.2)] });
  // ---------- 3b "and he pops it himself." (kitchen_b): at the table he holds the pin up, a grimace ----------
  const KB = 'kitchen_b', o6 = PS('sitChair', { seated: 1, furn: false, at: 0.1, ex: 'determined', sw: 0.2 }), q6 = seated(KB, 'seatHip', 'hero', 'sw322', o6, 1), p6 = q6.p, z6 = X.headZ(p6, 280), cam6 = cc(p6.hx + 0.3 * p6.r, p6.hy + 1.4 * p6.r, z6);
  X.shot(KB, c3b, c4, { label: '3b and pops it himself (kitchen: seated at the table, a grimace; a ring shows the pin popping the blister)', cam: push(c3b, c4, cam6[0], cam6[1], cam6[2], 1.04), people: [X.who('me', p6, [[c3b - 1, 'sw322', q6.o]])], fore: [layer(KB, 'mid'), ring(B.popRing, c3b, p6, cam6, 2.0)] });
  // ---------- 4 "He wears the same shoes again the next day." (street_c): he walks on, the camera follows ----------
  const SC = 'street_c', R4 = PS('walk', { rate: 0.3, ex: 'flat', swing: 0.25, sw: 0.1 }), T4 = c4 - 0.3, p7 = slide(standOn(X, SC, 'walk', 'hero', 'sw322', R4, 1), -330), z7 = X.headZ(p7, 330);
  const hx7 = (t) => { const J = X.jointAt(p7, 'sw322', t - T4, R4, 'Hd'), d = (ACTIONS.sw322(t - T4, R4).dx || 0) * p7.f * p7.sc; return J[0] + d; }, kf7 = [];
  for (let t = c4; t < c5; t += 0.3) kf7.push([t, hx7(t) + 0.3 * p7.r, p7.hy + 1.9 * p7.r, z7 * 0.97]); kf7.push([c5, hx7(c5) + 0.3 * p7.r, p7.hy + 1.9 * p7.r, z7 * 1.0]);
  X.shot(SC, c4, c5, { label: '4 the same shoes again the next day (street: he walks on, the camera follows)', cam: X.KC(c4, kf7), people: [X.who('me', p7, [[T4, 'sw322', R4]])] });
  // ---------- 5a "His heel turns red," (bath_w): he stands and looks down; a ring shows the heel red, hot and puffy ----------
  const BW = 'bath_w', o8 = PS('stand', { ex: 'worried', sw: 0.3 }), p8 = standOn(X, BW, 'mid', 'hero', 'sw322', o8, -1), z8 = X.headZ(p8, 290), cam8 = cc(p8.hx + 0.3 * p8.r, p8.hy + 1.8 * p8.r, z8 * 0.9);
  X.shot(BW, c5, c5b, { label: '5a his heel turns red (bathroom: he looks down; a ring shows the heel red, hot and puffy)', cam: push(c5, c5b, cam8[0], cam8[1], cam8[2], 1.03), people: [X.who('me', p8, [[c5 - 1, 'sw322', o8]])], fore: [ring(B.redRing, c5, p8, cam8, 2.2)] });
  // ---------- 5b "hot, and puffy." (hall_b): hands on his head, it is awful ----------
  const HB = 'hall_b', o9 = PS('shocked', { at: 0.1, ex: 'worried', sw: 0.3 }), p9 = X.place(HB, 'head', 'hero', 'sw322', o9, 0.25, 1), z9 = X.headZ(p9, 300);
  X.shot(HB, c5b, c6, { label: '5b hot and puffy (hall: shocked, hands spread)', cam: push(c5b, c6, p9.hx + 0.2 * p9.r, p9.hy + 1.5 * p9.r, z9, 1.04), people: [X.who('me', p9, [[c5b - 1, 'sw322', o9]])] });
  // ---------- 6a "He gets a fever," (bed_teen_b): in bed, sweaty and flushed ----------
  const BB = 'bed_teen_b', o10 = PS('lieBed', { ex: 'pain' }), p10 = X.place(BB, 'lieHead', 'hero', 'sw322', o10, 0.25, 1), z10 = X.headZ(p10, 300);
  X.shot(BB, c6, c6b, { label: '6a he gets a fever (bedroom: in bed, flushed and sweaty)', cam: push(c6, c6b, p10.hx + 0.5 * p10.r, p10.hy + 1.2 * p10.r, z10, 1.04),
    people: [{ ...X.who('me', p10, [[c6 - 1, 'sw322', o10]], { clipBelow: p10.hy + 1.5 * p10.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- 6b "and the redness creeps up his leg." (living_a): on the couch, a ring shows the red creeping up a leg ----------
  const LA = 'living_a', o11 = PS('sitCouch', { ex: 'worried', sw: 0.3 }), q11 = seated(LA, 'couchHip', 'hero', 'sw322', o11, 1), p11 = q11.p, z11 = X.headZ(p11, 290), cam11 = cc(p11.hx + 0.3 * p11.r, p11.hy + 1.5 * p11.r, z11);
  X.shot(LA, c6b, c7, { label: '6b the redness creeps up his leg (living room: on the couch; a ring shows the red creeping up a leg)', cam: push(c6b, c7, cam11[0], cam11[1], cam11[2], 1.04), people: [X.who('me', p11, [[c6b - 1, 'sw322', q11.o]])], fore: [layer(LA, 'table'), ring(B.legRing, c6b, p11, cam11, 2.0)] });
  // ---------- 7a "At the hospital, the doctor says" (clinic_c): he sits on the exam table, the doctor sits and talks ----------
  const CC = 'clinic_c', o12 = PS('sitChair', { seated: 1, furn: false, dangle: 1, at: 0.1, ex: 'worried' }), o12d = PS('talk', { seated: 1, furn: false, beats: [0.4, 1.1], at: 0.1, ex: 'focus' });
  const q12 = seated(CC, 'patHip', 'hero', 'sw322', o12, 1), p12 = q12.p, q12d = seated(CC, 'docHip', 'doc', 'sw322', o12d, -1), pD = q12d.p;
  const z12 = min(X.headZ(p12, 300), 1080 / (abs(p12.hx - pD.hx) + 3.2 * p12.r)), cx12 = (p12.hx + pD.hx) / 2, cy12 = max(960 / z12, (p12.hy + pD.hy) / 2 + 0.7 * p12.r);
  X.shot(CC, c7, c7b, { label: '7a at the hospital the doctor says (clinic: he sits on the exam table, the doctor sits and talks)', cam: push(c7, c7b, cx12, cy12, z12, 1.04), people: [X.who('doc', pD, [[c7 - 1, 'sw322', q12d.o]]), X.who('me', p12, [[c7 - 1, 'sw322', q12.o]])] });
  // ---------- 7b [board] "the infection spread through his skin." ----------
  X.board(B.skinBoard, c7b, c8, { label: '7b board: skin layers, germs get in through a small opening, the red zone spreads', bg: '#16345A', diagram: false, cam: X.KC(c7b, [[c7b, 540, 960, 1.0], [c8, 540, 975, 1.05]], false) });
  // ---------- 8a "He gets strong medicine" (er_adult_b): in the ER bed, an IV bag on a pole beside him ----------
  const EB = 'er_adult_b', o13 = PS('lieBed', { ex: 'worried', ex2: 'tired', exAt: 1.0, sw: 1.0 }), p13 = X.place(EB, 'head', 'hero', 'sw322', o13, 0.25, 1), z13 = X.headZ(p13, 300);
  const iv13 = (g, tl, v, t) => B.ivFx(g, p13.hx + 1.55 * p13.r, p13.hy - 1.9 * p13.r, p13.r, p13.hx + 0.9 * p13.r, p13.hy + 3.2 * p13.r, t, ss((t - c8) / 0.25));
  X.shot(EB, c8, c8b, { label: '8a he gets strong medicine (ER bed: an IV bag on a pole beside him)', cam: push(c8, c8b, p13.hx + 0.2 * p13.r, p13.hy + 1.5 * p13.r, z13, 1.04),
    people: [{ ...X.who('me', p13, [[c8 - 1, 'sw322', o13]], { clipBelow: p13.hy + 1.15 * p13.r }), front: true, yaw: 0.15 }], fore: [layer(EB, 'mid'), iv13] });
  // ---------- 8b "through an IV." (hosp_h): standing in the hospital hall beside his IV pole ----------
  const HH = 'hosp_h', o14 = PS('stand', { ex: 'tired', sw: 0.3 }), p14 = slide(standOn(X, HH, 'push', 'hero', 'sw322', o14, 1), 300), z14 = X.headZ(p14, 300);
  const iv14 = (g, tl, v, t) => { const H = X.jointAt(p14, 'sw322', t - (c8b - 1), o14, 'WF'); B.ivFx(g, p14.hx + 2.3 * p14.r, p14.hy - 0.8 * p14.r, p14.r, H[0], H[1], t, ss((t - c8b) / 0.25)); };
  X.shot(HH, c8b, c9, { label: '8b through an IV (hospital hall: he stands beside his IV pole, the tube runs to his hand)', cam: push(c8b, c9, p14.hx + 1.1 * p14.r, p14.hy + 1.9 * p14.r, z14 * 0.9, 1.04), people: [X.who('me', p14, [[c8b - 1, 'sw322', o14]])], fore: [iv14] });
  // ---------- 9a "Back home," (yard_b): he walks into the backyard, the camera follows ----------
  const YB = 'yard_b', R9 = PS('walk', { rate: 0.3, ex: 'tired', swing: 0.25, sw: 0.1 }), T9 = c9 - 0.3, p15 = slide(standOn(X, YB, 'cook', 'hero', 'sw322', R9, 1), -200), z15 = X.headZ(p15, 330);
  const hx15 = (t) => { const J = X.jointAt(p15, 'sw322', t - T9, R9, 'Hd'), d = (ACTIONS.sw322(t - T9, R9).dx || 0) * p15.f * p15.sc; return J[0] + d; }, kf15 = [];
  for (let t = c9; t < c9b; t += 0.3) kf15.push([t, hx15(t) + 0.3 * p15.r, p15.hy + 1.9 * p15.r, z15 * 0.97]); kf15.push([c9b, hx15(c9b) + 0.3 * p15.r, p15.hy + 1.9 * p15.r, z15 * 1.0]);
  X.shot(YB, c9, c9b, { label: '9a back home (backyard: he walks in, the camera follows)', cam: X.KC(c9, kf15), people: [X.who('me', p15, [[T9, 'sw322', R9]])], fore: [layer(YB, 'grill')] });
  // ---------- 9b THE PUNCHLINE "his little brother asks if he can have the shoes." (living_b): the brother on the couch holds up the orange sneakers, hopeful; the hero stands behind the couch, arms crossed, BIG ----------
  const LB = 'living_b', o16 = PS('holdUp', { prop: 'shoes322', at: 0.15, ex: 'flat', sw: 0.2 }), o16b = PS('shrug', { seated: 1, furn: false, at: 0.2, hold: 2, ex: 'happy', sw: 0.3 });
  const p16 = standOn(X, LB, 'behind', 'hero', 'sw322', o16, 1), q16b = seated(LB, 'couchHip2', 'bro', 'sw322', o16b, -1), p16b = q16b.p;
  const z16 = min(X.headZ(p16, 290), 1080 / (abs(p16.hx - p16b.hx) + 3.2 * p16.r)), cx16 = (p16.hx + p16b.hx) / 2, cy16 = max(960 / z16, (p16.hy + p16b.hy) / 2 + 1.0 * p16.r);
  const cam16 = cc(cx16, cy16, z16);
  X.shot(LB, c9b, END, { label: '9b PUNCHLINE: his little brother asks for the shoes (living room: the brother on the couch asks with his palms up, hopeful; the hero stands behind the couch holding up the orange sneakers, deadpan, big)', cam: push(c9b, END, cx16, cy16, z16, 1.03), 
    people: [X.who('me', p16, [[c9b - 1, 'sw322', o16]]), X.who('bro', p16b, [[c9b - 1, 'sw322', q16b.o]])], fore: [layer(LB, 'couch'), ring(B.shoeRing, c9b, p16, cam16, 0)] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['blister', 'hospital', 'shoes', 'mall', 'heel', 'pops', 'red', 'hot', 'puffy', 'fever', 'redness', 'infection', 'IV', 'brother'], yAt: (t) => (t >= c9b ? 1560 : 1480) });
  X.sf(w(3, 'pops'), 'pop', -12); X.sf(w(5, 'puffy') - 0.1, 'thump', -11); X.sf(w(7, 'infection'), 'ding', -12); X.sf(w(9, 'shoes'), 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9b }, beds: [[c7, c7b, 'room'], [c8, c9, 'ward']] });
}
