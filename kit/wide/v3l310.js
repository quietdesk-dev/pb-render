// kit/wide/v3l310.js (W7w 12-20, K2/K3): s310 "What If You Walked Way Too Much". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. TEEN hero (guyA: curly hair, yellow tee, dark skin); friends = guyB / girlC; doctor = docA (a man in a coat, clearly different).
// Models: v3l322.js (rings, push, follow cam), v3l315.js. The foot is shown by zoom RINGS (art in boards310.js), never a pose. Street plates never cut street -> street.
// Shots (who: pose): 1a street_c hero walk (frame 0) | 1b clinic_a hero winceHand seated + crack ring | 2a living_a hero sitCouch | 2b yard_b hero walk (follow) | 3 bed_teen_a hero winceHand + ache ring |
//   4 street_b hero walk brisk (follow) | 5a hall_b hero stand + stab ring | 5b yard_w hero walk wide limp | 6a clinic_c hero sitChair + doc holdUp x-ray | 6b board x-ray crack | 7a clinic_b doc talk |
//   7b clinic_a hero shrug + bone ring | 8a hosp_h hero crutches + boot ring | 8b bed_teen_b hero lieBed | 9 street_b hero in a cart (punchline) + friend walks behind, boot ring.
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards310.js';
const ANG = ['street_b', 'er2_a', 'clinic_a', 'living_a', 'field_a', 'bed_teen_a', 'yard_w', 'hall_b', 'street_c', 'clinic_c', 'clinic_b', 'hosp_h', 'bed_teen_b'];
const X = await S0('s310-walked-all-day-foot-broke', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyA, kind: 'tee', top: '#F2B233', pants: '#2F3A5A', shoe: '#F4F4EE', s: 0.97 };   // a TEEN: no beard, no glasses, no bald head
CAST.hero = HE;
CAST.doc = { ...REAL_CAST.docA };
CAST.fr1 = { ...REAL_CAST.guyB, kind: 'tee', top: '#2FB36A', s: 0.97 };
CAST.fr2 = { ...REAL_CAST.girlC, s: 0.95 };
const PS = (pose, o = {}) => ({ pose, ...o });
const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
const lift = (p, dy) => { if (p.y != null) p.y -= dy; p.hy -= dy; p.chest = [p.chest[0], p.chest[1] - dy]; p.belly = [p.belly[0], p.belly[1] - dy]; return p; };
ACTIONS.sw310 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, mouth = null, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; if (mouth != null) P.mouth = mouth; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.04) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const ring = (art, t0, p, cam, off = 1.9) => (g, tl, v, t) => { const k = ss((t - t0 - 0.35) / 0.25); if (k <= 0) return; const r = 1.4 * p.r, cx = cam[0] + off * p.r, cy = cam[1] - 960 / cam[2] + r + 0.5 * p.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.clip(); art(g, r * 0.93, t - t0); g.restore(); g.restore(); };
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c2b = w(2, 'but') - 0.05, c3 = L0(3), c4 = L0(4), c5 = L0(5), c5b = w(5, 'and') - 0.05, c6 = L0(6), c6b = w(6, 'crack') - 0.05, c7 = L0(7), c7b = w(7, 'wore') - 0.25, c8 = L0(8), c8b = w(8, 'rest') - 0.1, c9 = L0(9);
  const follow = (ang, who, key, R, T, x0, zb, t0, t1, f = 1) => { const p = slide(standOn(X, ang, key, 'hero', 'sw310', R, f), x0), z = X.headZ(p, zb);
    const hx = (t) => { const J = X.jointAt(p, 'sw310', t - T, R, 'Hd'), d = (ACTIONS.sw310(t - T, R).dx || 0) * p.f * p.sc; return J[0] + d; }, kf = [];
    for (let t = t0; t < t1; t += 0.3) kf.push([t, hx(t) + 0.3 * p.r, p.hy + 1.9 * p.r, z * 0.97]); kf.push([t1, hx(t1) + 0.3 * p.r, p.hy + 1.9 * p.r, z]); return { p, kf }; };
  // ---------- 1a FRAME 0 "This guy walked all day" (street_c): he walks fast, the camera follows ----------
  const SB = 'street_b', R1 = PS('walk', { rate: 0.5, ex: 'happy', swing: 0.35, sw: 0.1 }), T1 = -0.3, f1 = follow(SB, 'hero', 'walk', R1, T1, -330, 330, 0, c1);
  X.shot(SB, 0, c1, { label: '1a he walked all day (frame 0: street b, he walks fast, happy, the camera follows)', cam: X.KC(0, f1.kf), people: [X.who('me', f1.p, [[T1, 'sw310', R1]])] });
  // ---------- 1b "and his foot broke." (er2_a): flash-forward, he sits scared on the ER bed, a ring shows the foot bones with a crack ----------
  const EA = 'er2_a', o2 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'scared', sw: 0.6 }), q20 = X.place(EA, 'head', 'hero', 'sw310', o2, 0.25, 1), hd2 = pt(EA, 'head'), p2 = X.place(EA, [hd2[0] - 0.4 * q20.r, hd2[1] - 1.7 * q20.r, ppm(EA, 'head')], 'hero', 'sw310', o2, 0.25, 1), z2 = X.headZ(p2, 300), cam2 = cc(p2.hx + 0.3 * p2.r, p2.hy + 1.5 * p2.r, z2);
  (SE[EA] = SE[EA] || []).push(clinicSeat(X, { p: p2, act: 'sw310', o: o2 }));
  X.shot(EA, c1, c2, { label: '1b and his foot broke (flash-forward: scared on the ER bed; a ring shows the foot bones with a crack)', cam: push(c1, c2, cam2[0], cam2[1], cam2[2], 1.04), people: [{ ...X.who('me', p2, [[c1 - 1, 'sw310', o2]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails'), ring(B.crackRing, c1, p2, cam2, 1.8)] });
  // ---------- 2a "He barely walks on a normal day," (living_a): on the couch, relaxed ----------
  const LA = 'living_a', o3 = PS('sitCouch', { ex: 'flat', sw: 0.3 }), q3 = seated(LA, 'couchHip', 'hero', 'sw310', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 300);
  X.shot(LA, c2, c2b, { label: '2a he barely walks on a normal day (living room: relaxed on the couch)', cam: push(c2, c2b, p3.hx + 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3, 1.04), people: [X.who('me', p3, [[c2 - 1, 'sw310', q3.o]])], fore: [layer(LA, 'table')] });
  // ---------- 2b "but this weekend he walks everywhere." (yard_b): he strides on, the camera follows ----------
  const YB = 'field_a', R2 = PS('walk', { rate: 0.55, ex: 'happy', swing: 0.35, sw: 0.1 }), T2 = c2b - 0.3, f2 = follow(YB, 'hero', 'field', R2, T2, -200, 330, c2b, c3);
  X.shot(YB, c2b, c3, { label: '2b this weekend he walks everywhere (park field: he strides on, the camera follows)', cam: X.KC(c2b, f2.kf), people: [X.who('me', f2.p, [[T2, 'sw310', R2]])] });
  // ---------- 3 "By night, the front of his foot starts to ache." (bed_teen_a): rubbing the foot-hand, a ring shows the front of the foot throbbing ----------
  const BA = 'bed_teen_a', o5 = PS('winceHand', { at: 0.1, ex: 'pain', sw: 0.3 }), p5 = X.place(BA, 'head', 'hero', 'sw310', o5, 0.25, 1), z5 = X.headZ(p5, 300), cam5 = cc(p5.hx + 0.3 * p5.r, p5.hy + 1.5 * p5.r, z5);
  X.shot(BA, c3, c4, { label: '3 by night the front of his foot aches (bedroom: he winces; a ring shows the front of the foot throbbing)', cam: push(c3, c4, cam5[0], cam5[1], cam5[2], 1.04), people: [X.who('me', p5, [[c3 - 1, 'sw310', o5]])], fore: [layer(BA, 'mid'), ring(B.acheRing, c3, p5, cam5, 1.8)] });
  // ---------- 4 "He ignores it and walks even more the next day." (street_b): brisk walk, the camera follows ----------
  const YW4 = 'yard_w', R4 = PS('walk', { rate: 0.7, ex: 'flat', swing: 0.4, sw: 0.1 }), T4 = c4 - 0.3, f4 = follow(YW4, 'hero', 'lawn', R4, T4, -300, 330, c4, c5);
  X.shot(YW4, c4, c5, { label: '4 he ignores it and walks even more (backyard lawn: a brisk walk, the camera follows)', cam: X.KC(c4, f4.kf), people: [X.who('me', f4.p, [[T4, 'sw310', R4]])] });
  // ---------- 5a "Now every step is a stab," (hall_b): he stops, a ring shows the foot jabbed ----------
  const HB = 'hall_b', o8 = PS('stand', { ex: 'pain', sw: 0.5 }), p8 = X.place(HB, 'head', 'hero', 'sw310', o8, 0.25, 1), z8 = X.headZ(p8, 300), cam8 = cc(p8.hx + 0.3 * p8.r, p8.hy + 1.5 * p8.r, z8);
  X.shot(HB, c5, c5b, { label: '5a now every step is a stab (hall: he stops, pained; a ring shows the foot being stabbed)', cam: push(c5, c5b, cam8[0], cam8[1], cam8[2], 1.04), people: [X.who('me', p8, [[c5 - 1, 'sw310', o8]])], fore: [ring(B.stabRing, c5, p8, cam8, 1.8)] });
  // ---------- 5b "and he limps." (yard_w): a wide, he limps across the lawn ----------
  const SC = 'street_c', R5 = PS('walk', { rate: 0.3, ex: 'pain', swing: 0.2, sw: 0.5 }), T5 = c5b - 0.3, p9 = standOn(X, SC, 'walk', 'hero', 'sw310', R5, 1), z9 = X.headZ(p9, 230);
  X.shot(SC, c5b, c6, { label: '5b and he limps (street wide, <= 1.5 s: a slow pained limp along the sidewalk)', cam: push(c5b, c6, p9.hx, p9.hy + 3.0 * p9.r, z9, 1.03), people: [X.who('me', p9, [[T5, 'sw310', R5]])] });
  // ---------- 6a "The x-ray shows a tiny" (clinic_c): the doctor holds up the x-ray, he sits on the table ----------
  const CC = 'clinic_c', o10 = PS('sitChair', { seated: 1, furn: false, dangle: 1, at: 0.1, ex: 'worried' }), o10d = PS('point', { seated: 1, furn: false, at: 0.1, ex: 'focus' });
  const q10 = seated(CC, 'patHip', 'hero', 'sw310', o10, 1), p10 = q10.p, q10d = seated(CC, 'docHip', 'doc', 'sw310', o10d, -1), pD = q10d.p;
  const z10 = min(X.headZ(p10, 300), 1080 / (abs(p10.hx - pD.hx) + 3.2 * p10.r)), cx10 = (p10.hx + pD.hx) / 2, cy10 = max(960 / z10, (p10.hy + pD.hy) / 2 + 0.7 * p10.r), cam10 = cc(cx10, cy10, z10);
  X.shot(CC, c6, c6b, { label: '6a the x-ray shows (clinic: the doctor points at the x-ray film in a ring, he sits on the table)', cam: push(c6, c6b, cx10, cy10, z10, 1.04), people: [X.who('doc', pD, [[c6 - 1, 'sw310', q10d.o]]), X.who('me', p10, [[c6 - 1, 'sw310', q10.o]])], fore: [ring(B.filmRing, c6, p10, cam10, 0.2)] });
  // ---------- 6b [board] "crack in a bone in his foot." ----------
  X.board(B.xrayBoard, c6b, c7, { label: '6b board: the x-ray foot, a tiny crack gets circled', bg: '#16345A', diagram: false, cam: X.KC(c6b, [[c6b, 540, 960, 1.0], [c7, 540, 975, 1.05]], false) });
  // ---------- 7a "The doctor says too much walking," (clinic_b): the doctor on his stool, talking ----------
  const KB = 'clinic_b', o12d = PS('talk', { seated: 1, furn: false, beats: [0.4, 1.0, 1.7], at: 0.1, ex: 'focus' }), q12d = seated(KB, 'docHip', 'doc', 'sw310', o12d, -1), pD2 = q12d.p, z12 = X.headZ(pD2, 330);
  X.shot(KB, c7, c7b, { label: '7a the doctor says too much walking (clinic: the doctor on his stool, talking with his hands)', cam: push(c7, c7b, pD2.hx + 0.3 * pD2.r, pD2.hy + 1.5 * pD2.r, z12, 1.04), people: [X.who('doc', pD2, [[c7 - 1, 'sw310', q12d.o]])] });
  // ---------- 7b "too soon, wore the bone out." (clinic_a): he shrugs on the table, a ring shows a bone wearing thin ----------
  const CA = 'clinic_a', o13 = PS('shrug', { seated: 1, furn: false, dangle: 1, at: 0.1, hold: 2, ex: 'worried', sw: 0.3 }), q13 = seated(CA, 'patHip', 'hero', 'sw310', o13, 1), p13 = q13.p, z13 = X.headZ(p13, 300), cam13 = cc(p13.hx + 0.3 * p13.r, p13.hy + 1.5 * p13.r, z13 * 1.12);
  X.shot(CA, c7b, c8, { label: '7b too soon, wore the bone out (clinic, closer from the other side: he shrugs; a ring shows a bone wearing thin)', cam: push(c7b, c8, cam13[0], cam13[1], cam13[2], 1.04), people: [X.who('me', p13, [[c7b - 1, 'sw310', q13.o]])], fore: [ring(B.boneRing, c7b, p13, cam13, 1.8)] });
  // ---------- 8a "He has to wear a big boot and" (hosp_h): on crutches, a ring shows the big boot ----------
  const HH = 'hosp_h', o14 = PS('crutches', { walk: 1, rate: 0.5, hurt: 'F', ex: 'tired', sw: 0.2 }), p14 = slide(standOn(X, HH, 'push', 'hero', 'sw310', o14, 1), 280), z14 = X.headZ(p14, 300), cam14 = cc(p14.hx + 0.6 * p14.r, p14.hy + 1.9 * p14.r, z14 * 0.9);
  X.shot(HH, c8, c8b, { label: '8a he has to wear a big boot (hospital hall: on crutches; a ring shows the big grey boot)', cam: push(c8, c8b, cam14[0], cam14[1], cam14[2], 1.04), people: [X.who('me', p14, [[c8 - 1, 'sw310', o14]])], fore: [ring(B.bootRing, c8, p14, cam14, 1.9)] });
  // ---------- 8b "rest for weeks." (bed_teen_b): lying in bed resting ----------
  const BB = 'bed_teen_b', o15 = PS('lieBed', { ex: 'tired' }), p15 = X.place(BB, 'lieHead', 'hero', 'sw310', o15, 0.25, 1), z15 = X.headZ(p15, 300);
  X.shot(BB, c8b, c9, { label: '8b rest for weeks (bedroom: lying in bed, resting)', cam: push(c8b, c9, p15.hx + 0.5 * p15.r, p15.hy + 1.2 * p15.r, z15, 1.04), people: [{ ...X.who('me', p15, [[c8b - 1, 'sw310', o15]], { clipBelow: p15.hy + 1.5 * p15.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- 9 THE PUNCHLINE "his friends push him around the mall in a shopping cart." (street_b): he sits in a cart, grinning, a friend pushes ----------
  const o16 = PS('sitChair', { seated: 1, furn: false, at: 0.1, ex: 'happy', sw: 0.5 }), p16 = X.place(SC, 'walkFeet', 'hero', 'sw310', o16, 0.25, 1, { by: 'hip' }); lift(p16, 4.0 * p16.r);
  const R16 = PS('cheer', { at: 0.2, ex: 'happy', sw: 0.2 }), p17 = slide(standOn(X, SC, 'walk', 'fr1', 'sw310', R16, 1), -2.7 * p16.r), z16 = X.headZ(p16, 270), cam16 = cc(p16.hx - 0.4 * p16.r, p16.hy + 2.9 * p16.r, z16), bootR = (g, tl, v, t) => ring(B.bootRing, c9, p16, cam16, 2.3)(g, tl, v, t);
  X.shot(SC, c9, END, { label: '9 PUNCHLINE: his friends push him around the mall in a shopping cart (street: he sits grinning in a cart, a friend cheers behind it; a ring shows the big boot)',
    cam: push(c9, END, cam16[0], cam16[1], cam16[2], 1.03), people: [X.who('fr1', p17, [[c9 - 1, 'sw310', R16]]), X.who('me', p16, [[c9 - 1, 'sw310', o16]])],
    fore: [(g, tl, v, t) => B.cartFx(g, p16.hx, p16.hy, p16.r, 1, t - c9, ss((t - c9 + 0.1) / 0.1)), bootR] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['foot', 'broke', 'walks', 'ache', 'stab', 'limps', 'x-ray', 'crack', 'bone', 'boot', 'rest', 'cart', 'friends'], yAt: (t) => (t >= c9 ? 1560 : 1480) });
  X.sf(w(3, 'ache'), 'thump', -12); X.sf(w(5, 'stab'), 'thump', -11); X.sf(w(6, 'crack'), 'ding', -12); X.sf(w(9, 'shopping'), 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9 }, beds: [[c6, c7b, 'room']] });
}
