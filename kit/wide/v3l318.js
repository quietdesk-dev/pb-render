// kit/wide/v3l318.js (W7s 12-20, K2/K3): s318 "What If You Ran Down the Stairs in Socks". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face/dx), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. A TEEN hero (his mom runs over, little brother); mom is clearly older (gray hair), brother a kid with the hero's skin.
// Models: v3l317.js (fall + run follow), v3l321.js, v3l307.js (clinic penlight), v3l304.js (walk).
// Shots (who: pose): 1a hall_b hero run (frame 0) | 1b er2_a hero sitChair (flash-forward) | 2a bed_door hero phone | 2b living_w hero run (follow) | 3 kitchen_c hero stand->fall (wide) |
//   4 board stairs tumble + smack | 5 kitchen_f hero fall (lying, dizzy, hand on head; wide) | 6 kitchen_g mom run | 7 clinic_c hero sitChair + doc docTool penlight | 8a bed_teen_b hero lieBed (ice pack, bruises) |
//   8b class_a hero sitChair wince | 9 hall_b hero walk (slow) + brother run, passes him (the punchline, hero big).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards318.js';
const ANG = ['living_a', 'kitchen_g', 'er2_a', 'bed_door', 'living_w', 'kitchen_c', 'kitchen_f', 'clinic_c', 'bed_teen_b', 'class_a'];
const X = await S0('s318-ran-downstairs-in-socks', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyE, hair: 'buzz', beard: null, s: 0.96 };   // a TEEN: no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#8E5BD6', pants: '#2F3A5A' };
CAST.mom = { ...REAL_CAST.oldB, skin: HE.skin, s: 0.98 };   // clearly older (gray bun, glasses), the hero's skin tone (family)
CAST.bro = { ...REAL_CAST.kidA, skin: HE.skin, kind: 'hoodie', top: '#F28C28' };   // the little brother: a kid, the hero's skin tone
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
ACTIONS.sw318 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.04) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const dxOf = (p, R, T) => (t) => (ACTIONS.pose(t - T, R).dx || 0) * p.f * p.sc;
  // a running / walking person that stays in frame: placed so that at the shot's middle he is at x = C; the camera follows him
  const follow = (p, R, T, t0, t1, C) => { const dx = dxOf(p, R, T); slide(p, C - (p.hx + (dx(t0) + dx(t1)) / 2)); return { dx, hx: (t) => p.hx + dx(t) }; };
  // standOn, but the feet are aligned with the STAND pose (a run / walk pose at t = 0 has an ankle in the air and would shift the person)
  const standR = (ang, key, who, act, o, f) => { const p = X.place(ang, key + 'Head', who, act, o, 0.25, f), a = X.jointAt(p, act, 0, PS('stand'), 'AB'), fl = pt(ang, key + 'Feet'), dy = fl[1] - a[1] - 0.12 * p.r; p.y += dy; p.hy += dy; p.chest = [p.chest[0], p.chest[1] + dy]; p.belly = [p.belly[0], p.belly[1] + dy]; return p; };
  const c1 = w(1, 'hit') - 0.05, c2 = L0(2), c2b = w(2, 'sprints') - 0.05, c3 = L0(3), c4 = L0(4), c5 = L0(5), c6 = L0(6), c7 = L0(7), c8 = L0(8), c8b = w(8, 'and') - 0.05, c9 = L0(9);
  const tFall = w(3, 'both') - 0.3;
  // ---------- 1a FRAME 0 "This guy ran downstairs in socks" (hall_b): he sprints down the hall in his socks, the camera follows ----------
  const HB = 'living_a', R1 = PS('run', { rate: 0.2, ex: 'determined' }), T1 = -0.3, p1 = standR(HB, 'floor', 'hero', 'sw318', R1, 1), z1 = X.headZ(p1, 320) * 0.88, f1 = follow(p1, R1, T1, 0, c1, 760), half1 = 540 / z1;
  const kf1 = []; for (let t = 0; t < c1; t += 0.2) kf1.push([t, ...cc(f1.hx(t) + 0.2 * p1.r, p1.hy + 2.6 * p1.r, z1)]); kf1.push([c1, ...cc(f1.hx(c1) + 0.2 * p1.r, p1.hy + 2.6 * p1.r, z1)]);
  X.shot(HB, 0, c1, { label: '1a he ran downstairs in socks (frame 0: sprinting across the living room toward the stairs, the camera follows)', cam: X.KC(0, kf1), people: [X.who('me', p1, [[T1, 'sw318', R1]])] });
  // ---------- 1b "and hit his head. Here's why." (er2_a, flash-forward): he sits on the ER bed, dizzy ----------
  const EA = 'er2_a', o2 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'worried', sw: 0.6 }), q20 = X.place(EA, 'head', 'hero', 'sw318', o2, 0.25, 1), hd2 = pt(EA, 'head'), p2 = X.place(EA, [hd2[0] - 0.4 * q20.r, hd2[1] - 1.7 * q20.r, ppm(EA, 'head')], 'hero', 'sw318', o2, 0.25, 1), z2 = X.headZ(p2, 300);
  (SE[EA] = SE[EA] || []).push(clinicSeat(X, { p: p2, act: 'sw318', o: o2 }));
  X.shot(EA, c1, c2, { label: '1b hit his head (flash-forward: on the ER bed, dizzy and worried)', cam: push(c1, c2, p2.hx + 0.3 * p2.r, p2.hy + 1.3 * p2.r, z2, 1.04),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw318', o2]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 2a "He's late," (bed_door): at the foot of the bed he checks the phone, panicking ----------
  const BD = 'bed_door', ftD = pt(BD, 'footTop')[1], o3 = PS('phone', { ex: 'shocked', sw: 0.3 }), p3 = X.place(BD, 'momHead', 'hero', 'sw318', o3, 0.25, 1), z3 = X.headZ(p3, 330);
  X.shot(BD, c2, c2b, { label: "2a he's late (bedroom: he checks the phone, shocked)", cam: push(c2, c2b, p3.hx + 0.2 * p3.r, p3.hy + 1.5 * p3.r, z3, 1.04),
    people: [X.who('me', p3, [[c2 - 1, 'sw318', o3]], { clipBelow: ftD + 2 })], fore: [layer(BD, 'foot')] });
  // ---------- 2b "so he sprints for the stairs in his socks." (living_w): he runs across the living room, the camera follows ----------
  const LA = 'living_w', R4 = PS('run', { rate: 0.2, ex: 'determined' }), T4 = c2b - 0.3, p4 = standR(LA, 'floor', 'hero', 'sw318', R4, 1), z4 = X.headZ(p4, 330) * 0.88, f4 = follow(p4, R4, T4, c2b, c3, 760), half4 = 540 / z4;
  const kf4 = []; for (let t = c2b; t < c3; t += 0.2) kf4.push([t, ...cc(f4.hx(t) + 0.2 * p4.r, p4.hy + 2.4 * p4.r, z4 * (0.98 + 0.02 * (t - c2b)))]); kf4.push([c3, ...cc(f4.hx(c3) + 0.2 * p4.r, p4.hy + 2.4 * p4.r, z4 * 1.03)]);
  X.shot(LA, c2b, c3, { label: '2b he sprints for the stairs in his socks (living room, the camera follows him across)', cam: X.KC(c2b, kf4), people: [X.who('me', p4, [[T4, 'sw318', R4]])] });
  // ---------- 3 "His foot slides on the wood, and both feet fly out." (kitchen_c): he stands, then his feet fly out and he drops (wide, head to floor in frame) ----------
  const KC = 'kitchen_c', o5 = PS('stand', { ex: 'shocked', sw: 1.2 }), o5f = PS('fall', { stay: 1, at: 0.05 }), p5 = standOn(X, KC, 'counter', 'hero', 'sw318', o5, 1), fy5 = pt(KC, 'counterFeet')[1], z5 = min(1920 / (fy5 - p5.hy + 2.2 * p5.r), 1080 / (8.2 * p5.r)), cy5 = (p5.hy - 1.4 * p5.r + fy5 + 0.8 * p5.r) / 2;
  X.shot(KC, c3, c4, { label: '3 his foot slides and both feet fly out (kitchen: he stands, then drops, wide)', cam: X.KC(c3, [[c3, ...cc(p5.hx, cy5, z5 * 1.0)], [c4, ...cc(p5.hx, cy5, z5 * 1.04)]]),
    people: [{ ...X.who('me', p5, [[c3 - 1, 'sw318', o5], [tFall, 'sw318', o5f]]), yaw: 0.45 }] });
  // ---------- 4 [board] "He bumps down every step, and his head smacks the floor." ----------
  X.board((g, u) => B.stairsBoard(g, u, { skin: CAST.hero.skin, shirt: CAST.hero.top, hair: CAST.hero.hairCol }), c4, c5, { label: '4 board: he bumps down every wooden step, a big smack on the floor (stars, a red burst)', bg: '#7B4A26', diagram: false, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 975, 1.05]], false) });
  // ---------- 5 "At the bottom, he lies there, dizzy, hand on his head." (kitchen_f): lying on the floor, dizzy, a hand on his head (wide) ----------
  const KA = 'kitchen_f', o6 = PS('fall', { stay: 1, at: 0.05, sw: 0 }), p6 = slide(standOn(X, KA, 'counter', 'hero', 'sw318', PS('stand'), 1), 880 - pt(KA, 'counterHead')[0]), fy6 = pt(KA, 'counterFeet')[1], z6 = min(1920 / (fy6 - p6.hy + 2.2 * p6.r), 1080 / (8.2 * p6.r)), cy6 = (p6.hy - 1.4 * p6.r + fy6 + 0.8 * p6.r) / 2;
  X.shot(KA, c5, c6, { label: '5 at the bottom he lies there, dizzy, hand on his head (kitchen floor, wide)', cam: push(c5, c6, p6.hx, cy6, z6, 1.04),
    people: [{ ...X.who('me', p6, [[c5 - 1.7, 'sw318', o6]]), yaw: 0.45 }] });
  // ---------- 6 "His mom runs over and says, 'Don't move!'" (kitchen_g): mom runs in, the camera follows ----------
  const KE = 'kitchen_g', R7 = PS('run', { rate: 0.2, ex: 'shocked' }), T7 = c6 - 0.3, p7 = standR(KE, 'counter', 'mom', 'sw318', R7, -1), z7 = X.headZ(p7, 330) * 0.88, f7 = follow(p7, R7, T7, c6, c7, 810), half7 = 540 / z7;
  const kf7 = []; for (let t = c6; t < c7; t += 0.2) kf7.push([t, ...cc(f7.hx(t) - 0.2 * p7.r, p7.hy + 2.6 * p7.r, z7 * (0.98 + 0.02 * (t - c6)))]); kf7.push([c7, ...cc(f7.hx(c7) - 0.2 * p7.r, p7.hy + 2.6 * p7.r, z7 * 1.03)]);
  X.shot(KE, c6, c7, { label: "6 his mom runs over and says don't move (kitchen: mom runs in, shocked, the camera follows)", cam: X.KC(c6, kf7), people: [X.who('mom', p7, [[T7, 'sw318', R7]])] });
  // ---------- 7 "At the ER, the doctor checks his head and says he got lucky." (clinic_c): he sits on the table, the doctor shines a penlight ----------
  const CC = 'clinic_c', o8 = PS('sitChair', { seated: 1, furn: false, dangle: 1, at: 0.1, ex: 'worried' }), o8d = PS('docTool', { prop: 'penlight', seated: 1, furn: false, at: 0.1, ex: 'focus' });
  const q8 = seated(CC, 'patHip', 'hero', 'sw318', o8, 1), p8 = q8.p, q8d = seated(CC, 'docHip', 'doc', 'sw318', o8d, -1), pD = q8d.p;
  const z8 = min(X.headZ(p8, 300), 1080 / (abs(p8.hx - pD.hx) + 3.2 * p8.r)), cx8 = (p8.hx + pD.hx) / 2, cy8 = max(960 / z8, (p8.hy + pD.hy) / 2 + 0.7 * p8.r);
  X.shot(CC, c7, c8, { label: '7 at the ER the doctor checks his head and says he got lucky (clinic: he sits on the table, the doctor shines a penlight)', cam: push(c7, c8, cx8, cy8, z8, 1.04),
    people: [X.who('doc', pD, [[c7 - 1, 'sw318', q8d.o]]), X.who('me', p8, [[c7 - 1, 'sw318', q8.o]])] });
  // ---------- 8a "He has bruises everywhere" (bed_teen_b): in bed, an ice pack on the blanket, bruises on his face ----------
  const BB = 'bed_teen_b', o9 = PS('lieBed', { ex: 'pain' }), p9 = X.place(BB, 'lieHead', 'hero', 'sw318', o9, 0.25, 1), z9 = X.headZ(p9, 300), ch9 = pt(BB, 'lieChest');
  X.shot(BB, c8, c8b, { label: '8a he has bruises everywhere (bedroom: in bed, bruises on his face, an ice pack on the blanket)', cam: push(c8, c8b, p9.hx + 0.5 * p9.r, p9.hy + 1.2 * p9.r, z9, 1.04),
    people: [{ ...X.who('me', p9, [[c8 - 1, 'sw318', o9]], { clipBelow: p9.hy + 1.5 * p9.r }), front: true }], fore: [layer(BB, 'blanket'), (g, tl, v, t) => B.packFx(g, p9.hx + 1.9 * p9.r, p9.hy + 2.4 * p9.r, 2.2 * p9.r, ss((t - c8 - 0.15) / 0.25))] });
  X.tops(c8, c8b, [(g, a, b, t) => { const k = ss((t - c8 - 0.3) / 0.3); B.bruiseFx(g, p9.hx + 0.5 * p9.rh, p9.hy + 0.55 * p9.rh, 0.17 * p9.rh, k); B.bruiseFx(g, p9.hx - 0.45 * p9.rh, p9.hy - 0.5 * p9.rh, 0.13 * p9.rh, k); }]);
  // ---------- 8b "and a sore tailbone for weeks." (class_a): he sits stiffly at his school desk, wincing ----------
  const CL = 'class_a', o10 = PS('sitChair', { seated: 1, furn: false, ex: 'pain', sw: 0.5 }), q10 = seated(CL, 'hip', 'hero', 'sw318', o10, 1), p10 = q10.p, z10 = X.headZ(p10, 380);
  X.shot(CL, c8b, c9, { label: '8b and a sore tailbone for weeks (class: he sits stiffly at his desk, wincing)', cam: push(c8b, c9, p10.hx + 0.3 * p10.r, p10.hy + 1.5 * p10.r, z10 * 0.97, 1.05),
    people: [{ ...X.who('me', p10, [[c8b - 1, 'sw318', q10.o]], { clipBelow: 2112 }), hideBelow: 'FB', yaw: 0.5 }], fore: [layer(CL, 'mid')] });
  // ---------- 9 THE PUNCHLINE "Now he takes the stairs one step at a time, and his little brother passes him." (hall_b): he creeps along, the kid sprints past ----------
  const RH = PS('walk', { rate: 0.18, ex: 'flat', swing: 0.3 }), RK = PS('run', { rate: 0.2, ex: 'happy' }), T9 = c9 - 0.3, tm = w(9, 'passes') + 0.1, TK = tm - 0.65;
  const onFloor = (who, act, o, f) => { const p = X.place('kitchen_g', 'counterHead', who, act, o, 0.25, f), a = X.jointAt(p, act, 0, PS('stand'), 'AB'), fl = pt('kitchen_g', 'counterFeet'), dy = fl[1] - a[1] - 0.12 * p.r; p.y += dy; p.hy += dy; p.chest = [p.chest[0], p.chest[1] + dy]; p.belly = [p.belly[0], p.belly[1] + dy]; return p; };
  const CX = pt('kitchen_g', 'counterHead')[0] + 150, p11 = onFloor('hero', 'sw318', RH, 1), p12 = onFloor('bro', 'sw318', RK, 1), dh = dxOf(p11, RH, T9), dk = dxOf(p12, RK, TK);
  slide(p11, CX - (p11.hx + dh(tm))); slide(p12, CX + 0.8 * p12.r - (p12.hx + dk(tm)));
  const fy9 = pt('kitchen_g', 'counterFeet')[1], z11 = min(1920 / (fy9 - p11.hy + 2.2 * p11.r), 1080 / (9 * p11.r)), cy9 = (p11.hy - 1.4 * p11.r + fy9 + 0.8 * p11.r) / 2;
  X.shot('kitchen_g', c9, END, { label: '9 PUNCHLINE: he creeps along slowly (careful step), his little brother runs full-body past him (kitchen wide, both full-body)', cam: X.KC(c9, [[c9, ...cc(CX, cy9, z11)], [END, ...cc(CX, cy9, z11 * 1.02)]]),
    people: [X.who('me', p11, [[T9, 'sw318', RH]]), X.who('bro', p12, [[c9 - 1, 'sw318', PS('stand', { ex: 'worried' })], [TK, 'sw318', RK]])] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['downstairs', 'socks', 'head', 'late', 'sprints', 'slides', 'fly', 'bumps', 'smacks', 'dizzy', 'mom', 'move', 'ER', 'lucky', 'bruises', 'tailbone', 'weeks', 'step', 'passes'], yAt: (t) => (t >= c9 ? 1560 : 1480) });
  X.sf(w(3, 'fly') - 0.05, 'thump', -11); X.sf(w(4, 'smacks') - 0.02, 'pop', -12); X.sf(w(7, 'lucky'), 'ding', -12); X.sf(w(9, 'passes'), 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9 }, beds: [[c7, c8, 'room']] });
}
