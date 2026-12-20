// kit/wide/v3l321.js (W7o 12-20, K2/K3): s321 "What If You Threw Up Way Too Hard". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row, objects have no faces, vomit is NEVER shown (a bucket + bent-over posture only). A TEEN hero ("his mom drives him"); mom is clearly older (gray hair).
// Models: v3l307.js, v3l317.js, v3l320.js, v3l309.js, v3l301.js, v3l280.js.
// Shots (who: pose): 1a bath_m hero bendOver + bucket (frame 0) | 1b er2_a hero sitChair (flash-forward) | 2 bed_teen_b hero lieBed + bucket | 3 bath_w hero clutchStomach | 4 hall_b hero clutchChest |
//   5a kitchen_b mom shocked (seated) | 5b car_s mom drive | 6 clinic_d doc holdUp scan | 7 board tube + tear | 8 er_adult_b hero lieBed (IV days) | 9 clinic_c hero sitChair BIG + nurse docTool tray + ring: ONE ice chip (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carDriver, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards321.js';
const ANG = ['bath_m', 'er2_a', 'bed_teen_b', 'bath_w', 'hall_b', 'kitchen_b', 'car_s', 'clinic_d', 'er_adult_b', 'clinic_c'];
const X = await S0('s321-threw-up-so-hard', ANG);
const { sin, cos, max, min, PI, abs } = Math;
const HE = { ...REAL_CAST.guyE, hair: 'buzz', beard: null, s: 0.96 };   // a TEEN ("his mom drives him"): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#8E5BD6', pants: '#2F3A5A' };
CAST.mom = { ...REAL_CAST.oldB, skin: HE.skin, s: 0.98 };   // clearly older (gray bun, glasses), the hero's skin tone (family)
CAST.doc = { ...REAL_CAST.docA };
CAST.nurse = { ...REAL_CAST.nurseA };
const PS = (pose, o = {}) => ({ pose, ...o });
const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
ACTIONS.sw321 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, heave = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1) + heave * 0.1 * sin(t * 8); P.lean += heave * 0.05 * sin(t * 8); if (ex2 && t >= exAt) P.ex = ex2; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const cc = (x, y, z) => [min(max(x, 540 / z), 1620 - 540 / z), min(max(y, 960 / z), 2880 - 960 / z), z];
  const push = (t0, t1, x, y, z, k = 1.04) => { const a = cc(x, y, z), b = cc(x, y, z * k); return X.KC(t0, [[t0, ...a], [t1, ...b]]); };
  const c1 = w(1, 'he') - 0.05, c2 = L0(2), c3 = L0(3), c4 = L0(4), c5 = L0(5), c5b = w(5, 'and') - 0.05, c6 = L0(6), c7 = L0(7), c8 = L0(8), c9 = L0(9);
  // ---------- 1a FRAME 0 "This guy threw up so hard" (bath_m): bent over at the hips next to a bucket (nothing shown) ----------
  const BM = 'bath_m', o1 = PS('bendOver', { at: -0.35, ex: 'pain', heave: 1 }), p1 = standOn(X, BM, 'mid', 'hero', 'sw321', o1, -1), z1 = X.headZ(p1, 300);
  const bucket1 = (g, tl, v, t) => { const H = X.jointAt(p1, 'sw321', t - (-1), o1, 'CF'), D = X.jointAt(p1, 'sw321', t - (-1), o1, 'Hd'); B.bucketFx(g, D[0] - p1.f * 0.4 * p1.r, H[1] + 0.6 * p1.r, 1.5 * p1.r, ss((t + 0.2) / 0.2)); };
  X.shot(BM, 0, c1, { label: '1a he threw up so hard (frame 0: bathroom, bent over at the hips next to a bucket)', cam: push(0, c1, p1.hx + p1.f * 1.3 * p1.r, p1.hy + 2.2 * p1.r, z1 * 0.9, 1.04), people: [X.who('me', p1, [[-1, 'sw321', o1]])], fore: [bucket1] });
  // ---------- 1b "he almost died. Here's what happened." (er2_a, flash-forward): he sits on the ER bed, pale and scared ----------
  const EA = 'er2_a', o2 = PS('sitChair', { seated: 1, furn: false, bed: 1, at: 0.1, ex: 'scared', sw: 0.6 }), q20 = X.place(EA, 'head', 'hero', 'sw321', o2, 0.25, 1), hd2 = pt(EA, 'head'), p2 = X.place(EA, [hd2[0] - 0.4 * q20.r, hd2[1] - 1.7 * q20.r, ppm(EA, 'head')], 'hero', 'sw321', o2, 0.25, 1), z2 = X.headZ(p2, 300);
  (SE[EA] = SE[EA] || []).push(clinicSeat(X, { p: p2, act: 'sw321', o: o2 }));
  X.shot(EA, c1, c2, { label: '1b he almost died (flash-forward: on the ER bed, scared)', cam: push(c1, c2, p2.hx + 0.3 * p2.r, p2.hy + 1.3 * p2.r, z2, 1.04),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw321', o2]]), yaw: 0.3 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 2 "He catches a stomach bug and throws up all night." (bed_teen_b): in bed, a bucket by the bed, gray light ----------
  const BB = 'bed_teen_b', o3 = PS('lieBed', { ex: 'pain' }), p3 = X.place(BB, 'lieHead', 'hero', 'sw321', o3, 0.25, 1), z3 = X.headZ(p3, 300);
  X.shot(BB, c2, c3, { label: '2 a stomach bug, throws up all night (bedroom: in bed, a blue bucket by the pillow)', cam: push(c2, c3, p3.hx + 0.5 * p3.r, p3.hy + 1.2 * p3.r, z3, 1.04),
    people: [{ ...X.who('me', p3, [[c2 - 1, 'sw321', o3]], { clipBelow: p3.hy + 1.5 * p3.r }), front: true }], fore: [layer(BB, 'blanket'), (g, tl, v, t) => B.bucketFx(g, p3.hx - 2.2 * p3.r, p3.hy + 3.2 * p3.r, 1.7 * p3.r, ss((t - c2) / 0.2))] });
  // ---------- 3 [bath_t] "By morning, he's still heaving, again and again." (bath_t): standing hunched, both hands on his belly ----------
  const BT = 'bath_w', o4 = PS('clutchStomach', { at: 0.1, rock: 1, ex: 'pain', sw: 0.3 }), p4 = standOn(X, BT, 'mid', 'hero', 'sw321', o4, 1), z4 = X.headZ(p4, 300);
  X.shot(BT, c3, c4, { label: "3 by morning he's still heaving, again and again (bathroom: hunched, both hands on his belly)", cam: push(c3, c4, p4.hx + 0.2 * p4.r, p4.hy + 1.3 * p4.r, z4, 1.04), people: [X.who('me', p4, [[c3 - 1, 'sw321', o4]])] });
  // ---------- 4 "Then a sharp, awful pain hits his chest." (hall_b): he stops in the hall, both palms on his chest ----------
  const HB = 'hall_b', o5 = PS('clutchChest', { at: 0.15, ex: 'shocked', sw: 0.3 }), p5 = X.place(HB, 'head', 'hero', 'sw321', o5, 0.25, 1), z5 = X.headZ(p5, 300);
  X.shot(HB, c4, c5, { label: '4 a sharp, awful pain hits his chest (hall: he stops, both palms on his chest)', cam: push(c4, c5, p5.hx + 0.2 * p5.r, p5.hy + 1.3 * p5.r, z5, 1.04), people: [X.who('me', p5, [[c4 - 1, 'sw321', o5]])] });
  // ---------- 5a "His mom hears him" (kitchen_b): mom at the table jumps, shocked ----------
  const KB = 'kitchen_b', o6 = PS('shocked', { seated: 1, furn: false, at: 0.25, ex: 'shocked' }), q6 = seated(KB, 'seatHip', 'mom', 'sw321', o6, 1), p6 = q6.p, z6 = X.headZ(p6, 300);
  X.shot(KB, c5, c5b, { label: '5a his mom hears him (kitchen: mom at the table jumps, shocked)', cam: push(c5, c5b, p6.hx + 0.3 * p6.r, p6.hy + 1.4 * p6.r, z6, 1.04), people: [X.who('mom', p6, [[c5 - 1, 'sw321', q6.o]])], fore: [layer(KB, 'mid')] });
  // ---------- 5b "and drives him to the ER." (car_s): mom at the wheel in profile, hurrying ----------
  const CS = 'car_s', qS = sit(CS, carDriver(X, CS, 'mom', 1, { steer: 0.5, shake: 1, ex: 'scared' })), pS = qS.p, z7 = X.headZ(pS, 300);
  X.shot(CS, c5b, c6, { label: '5b and drives him to the ER (car: mom at the wheel in profile, hurrying)', cam: push(c5b, c6, pS.hx + 0.9 * pS.r * pS.f, pS.hy + 1.5 * pS.r, z7, 1.04), people: [X.who('mom', pS, [[c5b - 1, qS.act, qS.o]])], fore: [layer(CS, 'console')] });
  // ---------- 6 "The scan shows a tear in the tube between his mouth and stomach." (clinic_d): the doctor holds up the scan ----------
  const KA = 'clinic_d', o7 = PS('holdUp', { prop: 'scan321', at: 0.1, ex: 'focus' }), p7 = X.place(KA, [1180, pt(KA, 'docHead')[1], ppm(KA, 'docHead')], 'doc', 'sw321', o7, 0.25, -1), z8 = X.headZ(p7, 300);
  X.shot(KA, c6, c7, { label: '6 the scan shows a tear in the tube (clinic: the doctor holds up the scan)', cam: push(c6, c7, p7.hx + 0.5 * p7.r, p7.hy + 0.4 * p7.r, z8, 1.04), people: [X.who('doc', p7, [[c6 - 1, 'sw321', o7]])] });
  // ---------- 7 [board] "The doctor says it's very rare, but vomiting hard enough can do it." ----------
  X.board(B.tubeBoard, c7, c8, { label: '7 board: mouth, food tube, stomach; a small tear in the tube; VERY RARE', bg: '#16345A', diagram: false, cam: X.KC(c7, [[c7, 540, 960, 1.0], [c8, 540, 975, 1.05]], false) });
  // ---------- 8 "He gets treated right away and stays a few days." (er_adult_b): he lies in the hospital bed, calmer ----------
  const EB = 'er_adult_b', o9 = PS('lieBed', { ex: 'worried', ex2: 'tired', exAt: 1.2, sw: 1.0 }), p9 = X.place(EB, 'head', 'hero', 'sw321', o9, 0.25, 1), z9 = X.headZ(p9, 300);
  X.shot(EB, c8, c9, { label: '8 treated right away, stays a few days (hospital bed: he lies back, calmer)', cam: push(c8, c9, p9.hx + 0.2 * p9.r, p9.hy + 1.5 * p9.r, z9, 1.04),
    people: [{ ...X.who('me', p9, [[c8 - 1, 'sw321', o9]], { clipBelow: p9.hy + 1.15 * p9.r }), front: true, yaw: 0.15 }], fore: [layer(EB, 'mid')] });
  // ---------- 9 THE PUNCHLINE "His first meal in the hospital is one ice chip." (clinic_c): the hero sits BIG, a nurse holds a tray with ONE ice chip; a zoom ring shows it ----------
  const CC = 'clinic_c', o10 = PS('sitChair', { seated: 1, furn: false, dangle: 1, at: 0.1, ex: 'flat' }), o10n = PS('docTool', { prop: 'tray321', seated: 1, furn: false, at: 0.1, ex: 'happy' });
  const q10 = seated(CC, 'patHip', 'hero', 'sw321', o10, 1), p10 = q10.p, q10n = seated(CC, 'docHip', 'nurse', 'sw321', o10n, -1), pN = q10n.p;
  const z10 = min(X.headZ(p10, 300), 1080 / (abs(p10.hx - pN.hx) + 3.2 * p10.r)), cx10 = (p10.hx + pN.hx) / 2, cy10 = max(960 / z10, (p10.hy + pN.hy) / 2 + 0.7 * p10.r);
  const ring = (g, tl, v, t) => { const k = ss((t - c9 - 0.5) / 0.25); if (k <= 0) return; const r = 1.5 * p10.r, cx = cx10, cy = cy10 - 960 / (z10 * 1.02) + r + 0.3 * p10.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.clip(); B.iceRing(g, r * 0.93, t); g.restore(); g.restore(); };
  X.shot(CC, c9, END, { label: '9 PUNCHLINE: his first meal is one ice chip (clinic: he sits BIG, a nurse holds a tray, a zoom ring shows ONE small ice chip)', cam: push(c9, END, cx10, cy10, z10, 1.02),
    people: [X.who('nurse', pN, [[c9 - 1, 'sw321', q10n.o]]), X.who('me', p10, [[c9 - 1, 'sw321', q10.o]])], fore: [ring] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['threw', 'died', 'bug', 'heaving', 'chest', 'pain', 'mom', 'ER', 'scan', 'tear', 'rare', 'treated', 'ice'], yAt: (t) => (t >= c9 ? 1560 : 1480) });
  X.sf(w(2, 'throws') + 0.05, 'pop', -13); X.sf(w(4, 'sharp') - 0.05, 'thump', -10); X.sf(w(6, 'tear'), 'tick', -12); X.sf(w(7, 'rare'), 'ding', -12); X.sf(w(9, 'ice'), 'boing', -12);
  return X.done({ music: { t0: 0, t1: c9 }, beds: [[c8, c9, 'ward']] });
}
