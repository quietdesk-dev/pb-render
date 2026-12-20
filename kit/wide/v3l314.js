// kit/wide/v3l314.js (W7v 12-20, K2/K3): s314 "What If You Wore a Tight Ponytail Every Day". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces. A GIRL hero in every shot (girlB, auburn ponytail; 'heroL' = the same girl, loose hair, from line 8).
// Models: v3l315.js (hero big, seated, clipBelow), v3l318.js (follow walk, onFloor feet), v3l304.js (girl hero).
// Shots (who: pose): 1a bath_m hero handsOnHead (frame 0) | 1b bed_teen_a hero handsFace (flash, hairline gone) | 2a kitchen_b hero handsOnHead (seated) | 2b bath_t hero holdUp hair tie (tub) |
//   3 class_a hero winceHand->handsOnHead? (sore scalp) | 4 bed_teen_b hero lieBed | 5 board hair | 6 living_a hero thinking (couch, hairline moving) | 7 clinic_c hero sitChair + doc docTool penlight |
//   8 hall_b heroL walk (follow) | 9 street_b heroL shrug BIG + two classmates in hats (stand / armsCrossed).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards314.js';
const ANG = ['bath_m', 'bed_teen_a', 'kitchen_b', 'bath_t', 'class_a', 'bed_teen_b', 'living_a', 'clinic_c', 'hall_b', 'street_b'];
const X = await S0('s314-wore-a-tight-ponytail', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.girlB, kind: 'tee', top: '#2FB8B0', pants: '#2F3A5A', s: 0.95 };
CAST.hero = { ...HE };
CAST.heroL = { ...HE, hair: 'long' };                                                       // the same girl, loose from line 8 on
CAST.fr1 = { ...REAL_CAST.girlD, hat: '#F2C230', kind: 'tee', top: '#E8503A', pants: '#34405A', s: 0.95 };   // classmates, in hats
CAST.fr2 = { ...REAL_CAST.guyC, hat: '#2F7FD8', kind: 'hoodie', top: '#6B8E3A', pants: '#2A2E3A', s: 0.97 };
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw314 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];   // keep the camera inside the plate (no black band)
  const push = (t0, t1, x, y, z, k = 1.05) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const dxOf = (p, R, T) => (t) => (ACTIONS.pose(t - T, R).dx || 0) * p.f * p.sc;
  const onFloor = (ang, headKey, feetKey, who, act, o, f) => { const p = X.place(ang, headKey, who, act, o, 0.25, f), a = X.jointAt(p, act, 0, PS('stand'), 'AB'), fl = pt(ang, feetKey), dy = fl[1] - a[1] - 0.12 * p.r; p.y += dy; p.hy += dy; p.chest = [p.chest[0], p.chest[1] + dy]; p.belly = [p.belly[0], p.belly[1] + dy]; return p; };
  const hl = (p, act, o, tKey, kf, fixed = false) => (g, a, b, t) => { const k = kf(t); if (k <= 0) return; const H = fixed ? [p.hx, p.hy] : X.jointAt(p, act, t - tKey, o, 'Hd'); B.hairlineFx314(g, H[0], H[1], p.rh || p.r, p.f, k, CAST.hero.skin); };
  // ---- cut times (absolute seconds, on words) ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c2b = w(2, 'hard') - 0.05, c3 = L0(3), c4 = L0(4), c5 = L0(5), c6 = L0(6), c7 = L0(7), c8 = L0(8), c9 = L0(9);
  // ---------- 1a FRAME 0 "This girl wore a tight ponytail" (bath_m): at the mirror she yanks her hair up, eyes squeezed ----------
  const BM = 'bath_m', k1 = -0.5, o1 = PS('handsOnHead', { at: 0, ex: 'pain', sw: 0.4 }), p1 = standOn(X, BM, 'mir', 'hero', 'sw314', o1, 1), z1 = X.headZ(p1, 330);
  X.shot(BM, 0, c1, { label: '1a she wore a tight ponytail (frame 0: bathroom mirror, both hands yank her hair up, eyes squeezed)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.97, 1.05),
    people: [X.who('me', p1, [[k1, 'sw314', o1]])], fore: [layer(BM, 'vanity')] });
  // ---------- 1b "and lost her hair. Here's why." (bed_teen_a, flash-forward): on the bed edge, hands on her cheeks, the hairline gone back ----------
  const BA = 'bed_teen_a', o2 = PS('handsFace', { seated: 1, furn: false, at: 0.1, ex: 'shocked', sw: 0.3 }), q2 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw314', o2, 1), p2 = q2.p, z2 = X.headZ(p2, 330);
  X.shot(BA, c1, c2, { label: '1b lost her hair (flash-forward: on the bed edge, hands on her cheeks, the hairline far back)', cam: push(c1, c2, p2.hx + 0.1 * p2.r, p2.hy + 1.3 * p2.r, z2 * 0.97, 1.05),
    people: [X.who('me', p2, [[c1 - 1, 'sw314', q2.o]])], fore: [layer(BA, 'mid')] });
  X.tops(c1, c2, [hl(p2, 'sw314', q2.o, c1 - 1, () => 1)]);
  // ---------- 2a "She pulls her hair back" (kitchen_b): seated at the table, both hands pull her hair up tight ----------
  const KB = 'kitchen_b', o3 = PS('handsOnHead', { seated: 1, furn: false, at: 0.05, ex: 'pain', sw: 0.3 }), q3 = seated(KB, 'seatHip', 'hero', 'sw314', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 330);
  X.shot(KB, c2, c2b, { label: '2a she pulls her hair back (kitchen table: both hands pull her hair up tight, a wince)', cam: push(c2, c2b, p3.hx + 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3 * 0.97, 1.05),
    people: [X.who('me', p3, [[c2 - 1, 'sw314', q3.o]])] });
  // ---------- 2b "as hard as she can, every single day." (bath_t): in the tub she snaps a hair tie on, hand up ----------
  const BT = 'bath_t', o4 = PS('holdUp', { prop: 'tie314', seated: 1, furn: false, at: 0.1, ex: 'determined', sw: 0.3 }), q4 = seated(BT, 'tubHip', 'hero', 'sw314', o4, -1), p4 = q4.p, z4 = X.headZ(p4, 330);
  X.shot(BT, c2b, c3, { label: '2b as hard as she can, every single day (bath: she sits in the tub and holds a red hair tie up, determined)', cam: push(c2b, c3, p4.hx + 0.3 * p4.r * p4.f, p4.hy + 1.9 * p4.r, z4 * 0.95, 1.06),
    people: [X.who('me', p4, [[c2b - 1, 'sw314', q4.o]])], fore: [layer(BT, 'tub')] });
  // ---------- 3 "By afternoon, her scalp is sore." (class_a): at her desk, both hands on her head, wincing ----------
  const CA = 'class_a', o5 = PS('handsOnHead', { seated: 1, furn: false, at: 0.15, ex: 'pain', sw: 0.4 }), q5 = seated(CA, 'hip', 'hero', 'sw314', o5, 1), p5 = q5.p, z5 = X.headZ(p5, 330);
  X.shot(CA, c3, c4, { label: '3 by afternoon her scalp is sore (class: at her desk, both hands on her head, wincing)', cam: push(c3, c4, p5.hx + 0.3 * p5.r, p5.hy + 1.5 * p5.r, z5 * 0.97, 1.05),
    people: [{ ...X.who('me', p5, [[c3 - 1, 'sw314', q5.o]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid')] });
  // ---------- 4 "She even sleeps in the ponytail." (bed_teen_b): in bed, the tight ponytail on the pillow ----------
  const BB = 'bed_teen_b', o6 = PS('lieBed', { ex: 'tired' }), p6 = X.place(BB, 'lieHead', 'hero', 'sw314', o6, 0.25, 1), z6 = X.headZ(p6, 330);
  X.shot(BB, c4, c5, { label: '4 she even sleeps in the ponytail (in bed: head on the pillow, the ponytail, tired)', cam: push(c4, c5, p6.hx + 0.5 * p6.r, p6.hy + 1.0 * p6.r, z6 * 0.97, 1.05),
    people: [{ ...X.who('me', p6, [[c4 - 1, 'sw314', o6]], { clipBelow: p6.hy + 1.5 * p6.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- 5 [board] "Little hairs start breaking along her hairline." ----------
  X.board(B.hairBoard314, c5, c6, { label: '5 board: close on a scalp, hairs pulled tight to a red band, the hairline ones snap and drift off', bg: '#5B2A5E', diagram: false, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 975, 1.05]], false) });
  // ---------- 6 "Her hairline starts to move back." (living_a): on the couch, a hand at her chin, studying herself, the hairline creeping back ----------
  const LA = 'living_a', o7 = PS('thinking', { seated: 1, furn: false, at: 0.1, ex: 'worried', sw: 0.3 }), q7 = seated(LA, 'couchHip', 'hero', 'sw314', o7, 1), p7 = q7.p, z7 = X.headZ(p7, 330);
  X.shot(LA, c6, c7, { label: '6 her hairline starts to move back (living room couch: a hand at her chin, worried, the hairline creeping back)', cam: push(c6, c7, p7.hx + 0.3 * p7.r, p7.hy + 1.5 * p7.r, z7 * 0.97, 1.05),
    people: [X.who('me', p7, [[c6 - 1, 'sw314', q7.o]])] });
  X.tops(c6, c7, [hl(p7, 'sw314', q7.o, c6 - 1, (t) => 0.2 + 0.6 * ss((t - c6) / 1.4))]);
  // ---------- 7 "The dermatologist says ... permanent." (clinic_c): she sits on the exam table, the doctor holds a penlight to her hairline ----------
  const KL = 'clinic_c', o8 = PS('sitChair', { seated: 1, furn: false, dangle: 1, at: 0.1, ex: 'worried' }), o8d = PS('docTool', { prop: 'penlight', seated: 1, furn: false, at: 0.1, ex: 'focus' });
  const q8 = seated(KL, 'patHip', 'hero', 'sw314', o8, 1), q8d = seated(KL, 'docHip', 'doc', 'sw314', o8d, -1), pP = q8.p, pD = q8d.p;
  const z8 = min(X.headZ(pP, 300), 1080 / (abs(pD.hx - pP.hx) + 3.4 * pP.r)), cx8 = (pP.hx + pD.hx) / 2, cy8 = max(960 / z8, (pP.hy + pD.hy) / 2 + 0.8 * pP.r);
  X.shot(KL, c7, c8, { label: '7 the dermatologist says the pulling hurts the roots, and it can become permanent (clinic: she sits, the doctor lights her hairline with a penlight)', cam: push(c7, c8, cx8, cy8, z8 * 0.98, 1.05),
    people: [X.who('doc', pD, [[c7 - 1, 'sw314', q8d.o]]), X.who('me', pP, [[c7 - 1, 'sw314', q8.o]])] });
  X.tops(c7, c8, [hl(pP, 'sw314', q8.o, c7 - 1, () => 0.9)]);
  // ---------- 8 "So she wears it loose and low from then on." (hall_b): she walks the school hall, hair loose, calm; the camera follows ----------
  const HB = 'hall_b', R9 = PS('walk', { rate: 0.18, ex: 'happy', swing: 0.3 }), T9 = c8 - 0.3, p9 = onFloor(HB, 'head', 'feet', 'heroL', 'sw314', R9, 1), d9 = dxOf(p9, R9, T9), z9 = X.headZ(p9, 330) * 0.85;
  slide(p9, 760 - (p9.hx + (d9(c8) + d9(c9)) / 2));
  const kf9 = []; for (let t = c8; t < c9; t += 0.2) kf9.push([t, ...cc(p9.hx + d9(t) + 0.2 * p9.r, p9.hy + 2.6 * p9.r, z9)]); kf9.push([c9, ...cc(p9.hx + d9(c9) + 0.2 * p9.r, p9.hy + 2.6 * p9.r, z9)]);
  X.shot(HB, c8, c9, { label: '8 so she wears it loose and low (school hall: she walks, hair loose, calm, the camera follows)', cam: X.KC(c8, kf9), people: [X.who('me', p9, [[T9, 'sw314', R9]])] });
  // ---------- 9 THE PUNCHLINE "half her class shows up in hats" (street_b): the girl stands BIG, palms up, two classmates in hats on either side ----------
  const SB = 'street_b', o10 = PS('shrug', { at: 0.2, hold: 3, ex: 'curious', sw: 0.3 }), o10a = PS('stand', { ex: 'happy', sw: 0.4 }), o10b = PS('armsCrossed', { ex: 'happy', sw: 0.4 });
  const p10 = onFloor(SB, 'walkHead', 'walkFeet', 'heroL', 'sw314', o10, 1), SP = 2.9 * p10.r;
  const p10a = onFloor(SB, 'walkHead', 'walkFeet', 'fr1', 'sw314', o10a, 1), p10b = onFloor(SB, 'walkHead', 'walkFeet', 'fr2', 'sw314', o10b, -1);
  slide(p10a, p10.hx - SP - p10a.hx); slide(p10b, p10.hx + SP - p10b.hx);
  const z10 = min(X.headZ(p10, 300), 1000 / (2 * SP + 3.2 * p10.r)), fy10 = pt(SB, 'walkFeet')[1];
  X.shot(SB, c9, END, { label: '9 PUNCHLINE half her class shows up in hats (street: the girl stands big, palms up; two classmates in hats beside her)', cam: X.KC(c9, [[c9, ...cc(p10.hx, (p10.hy - 1.4 * p10.r + fy10 + 0.3 * p10.r) / 2, z10 * 0.98)], [END, ...cc(p10.hx, (p10.hy - 1.4 * p10.r + fy10 + 0.3 * p10.r) / 2, z10 * 1.03)]]),
    people: [X.who('fr1', p10a, [[c9 - 1, 'sw314', o10a]]), X.who('fr2', p10b, [[c9 - 1, 'sw314', o10b]]), X.who('me', p10, [[c9 - 1, 'sw314', o10]])] });
  X.tops(c9, END, [hl(p10, 'sw314', o10, c9 - 1, () => 0.9)]);
  X.tops(c8, c9, [hl(p9, 'sw314', R9, T9, () => 0.8)]);
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['ponytail', 'hair', 'tight', 'every', 'sore', 'sleeps', 'breaking', 'hairline', 'roots', 'permanent', 'loose', 'hats'], yAt: (t) => (t >= c9 ? 1560 : 1480) });
  X.sf(w(5, 'breaking') - 0.05, 'pop', -12); X.sf(w(7, 'hurts') - 0.05, 'ding', -12); X.sf(w(9, 'hats') - 0.02, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9 }, beds: [[c7, c8, 'room']] });
}
