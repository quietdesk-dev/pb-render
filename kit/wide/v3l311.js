// kit/wide/v3l311.js (W7g 12-20, K2/K3): s311 "What If You Fell Asleep in the Sun". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face/dx), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row. Models: v3l309.js (this builder), v3l283.js (run / walk with a slide).
// Shots (who: pose): 1a yard_a hero sitChair asleep, headphones (frame 0) | 1b er_adult_a hero lieBed, red face | 2a board sun + UV meter | 2b yard_a CLOSE hero asleep, headphones | 3 yard_b hero shrug wakes |
//   4 bath_m hero shocked (red) | 5 bed_teen_b hero lieBed shivers | 6a car_d mom drive | 6b car_p hero winceHand (rear seat) | 7a clinic_c hero sitChair + doc talk | 7b board skin blister + water leaves |
//   8 er_adult_b hero lieBed + nurse docTool syringe + IV stand | 9a street_b hero walk, sun glare | 9b street_c hero run, towel on head (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, carRider, carDriver, standOn, ACTIONS, CAST } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards311.js';
const ANG = ['yard_a', 'er_adult_a', 'yard_b', 'bath_m', 'bed_teen_b', 'car_d', 'car_p', 'clinic_c', 'er_adult_b', 'street_b', 'street_c'];
const X = await S0('s311-napped-in-the-sun', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.girlB, kind: 'tee', top: '#4FC3B0', pants: '#2F3A5A', s: 0.92 };   // a TEEN girl (mom drives her); fair skin, auburn ponytail; the burn is a red flush on the SAME skin
CAST.mom = { ...REAL_CAST.girlB, hair: 'long', glasses: '#5A3A2A', blush: 0, freckles: 0, age: 1, kind: 'sweater', top: '#8A6AD0', pants: '#3A3F5A', s: 1.04 };   // family: same skin + hair colour; clearly older
CAST.doc = { ...REAL_CAST.docA };
CAST.nurse = { ...REAL_CAST.nurseA };
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw311 = (t, o = {}) => { const { sw = 0.2, fr = 3.1, still = 0, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * fr); if (ex2 && t >= exAt) P.ex = ex2; if (!Number.isFinite(P.dx)) P.dx = still ? 0 : t * 100 * (r.rate || 1); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const V = { run: 2570, walk: 586 };   // measured in the cloud (12-20): px/s per unit of rate
  const midAt = (p, kind, rate, f, T, tm, C) => slide(p, (C - f * V[kind] * rate * (tm - T)) - p.hx);
  // an overlay on the head of the real hero (head units): draw(g, k, u), kf(t) = 0..1
  const hdAt = (p, act, u, o) => { const H = X.jointAt(p, act, u, o, 'Hd'), P = ACTIONS[act](u, o); return [H[0] + (P.dx || 0) * p.f * p.sc, H[1]]; };
  const headOn = (p, act, o, t0, kf, draw) => (g, tl, v, t) => { const k = kf(t); if (k <= 0) return; const u = t - t0, P = ACTIONS[act](u, o), H = hdAt(p, act, u, o), hk = (CAST[p.who] || {}).hk || 0.86;
    g.save(); g.translate(H[0], H[1]); g.scale(p.f * p.sc, p.sc); g.translate(-2.5 * sin(P.lean), 2.5 * cos(P.lean)); g.rotate(P.lean + P.head); g.scale(hk, hk); draw(g, k, u); g.restore(); };
  const one = () => 1, ramp = (a, b) => (t) => ss((t - a) / (b - a));
  const burn = (k0) => (g, k) => B.burnFace(g, k * k0), burnPh = (g, k) => { B.burnFace(g, 0.35 * k); B.phones(g); };
  // ---- cut times (word-timed) ----
  const c1 = w(1, 'needed') - 0.05, c2 = L0(2), c3 = w(2, 'headphones') - 0.15, c4 = L0(3), c5 = L0(4), c6 = L0(5), c7 = L0(6), c8 = w(6, 'to') - 0.05, c9 = L0(7), c10 = w(7, 'and') - 0.05, c11 = L0(8), c12 = L0(9), c13 = w(9, 'and') - 0.05;
  // ---------- 1a FRAME 0 "This girl napped in the sun" (yard_a): asleep in a patio chair, headphones on, the sun on her ----------
  const YA = 'yard_a', o1 = PS('sitChair', { furn: false, ex: 'asleep' }), q1 = seated(YA, 'tblHip', 'hero', 'sw311', { ...o1, sw: 0.9, fr: 1.7 }, 1), p1 = q1.p, z1 = X.headZ(p1, 340);
  X.shot(YA, 0, c1, { label: '1a she naps in the sun (patio chair, headphones, asleep) (frame 0)', cam: push(0, c1, p1.hx + 0.3 * p1.r, p1.hy + 1.6 * p1.r, z1 * 0.97, 1.06), people: [{ ...X.who('me', p1, [[-1, 'sw311', q1.o]]), yaw: 0.4 }], fore: [layer(YA, 'patio')] });
  X.tops(0, c1, [headOn(p1, 'sw311', q1.o, -1, ramp(0, 0.2), burnPh), (g, tl, v, t) => { const H = X.jointAt(p1, 'sw311', t + 1, q1.o, 'Hd'); B.sunGlare(g, H[0] + 3.4 * p1.r, H[1] - 3.2 * p1.r, 5.5 * p1.r, ss(t / 0.3), t); }]);
  // ---------- 1b "and needed an IV." (er_adult_a, flash-forward): in the ER bed, a red face ----------
  const EA = 'er_adult_a', o2 = PS('lieBed', { ex: 'worried' }), p2 = X.place(EA, 'head', 'hero', 'sw311', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.shot(EA, c1, c2, { label: '1b needed an IV (flash-forward: in the ER bed, a red face)', cam: push(c1, c2, p2.hx + 0.4 * p2.r, p2.hy + 0.8 * p2.r, z2 * 0.97, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw311', o2]], { clipBelow: p2.hy + 1.1 * p2.r }), front: true, yaw: 0.5 }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  X.tops(c1, c2, [headOn(p2, 'sw311', o2, c1 - 1, one, burn(1))]);
  // ---------- 2a [board] "She lies on a towel in the yard" ----------
  X.board(B.sunBoard, c2, c3, { label: '2a board: the sun arcs over the lawn, the girl asleep on a towel turns red, a UV meter climbs', bg: '#4AA8F0', diagram: false, cam: X.KC(c2, [[c2, 540, 960, 1.0], [c3, 540, 975, 1.05]], false) });
  // ---------- 2b "with headphones on." (yard_a, a CLOSE on her face and the headphones) ----------
  const o3 = PS('sitChair', { furn: false, ex: 'asleep' }), q3 = seated(YA, 'tblHip', 'hero', 'sw311', { ...o3, sw: 0.7, fr: 1.3 }, 1), p3 = q3.p, z3 = X.headZ(p3, 470);
  X.shot(YA, c3, c4, { label: '2b with headphones on (yard_a CLOSE on her asleep face and the headphones)', cam: push(c3, c4, p3.hx - 0.15 * p3.r, p3.hy + 0.9 * p3.r, z3 * 0.97, 1.05), people: [{ ...X.who('me', p3, [[c3 - 1, 'sw311', q3.o]]), yaw: 0.3 }], fore: [layer(YA, 'patio')] });
  X.tops(c3, c4, [headOn(p3, 'sw311', q3.o, c3 - 1, one, burnPh)]);
  // ---------- 3 "She falls asleep and wakes up hours later." (yard_b): by the back door she wakes, a dazed shrug, shocked, redder ----------
  const YB = 'yard_b', o4 = PS('shrug', { ex: 'asleep', ex2: 'shocked', exAt: w(3, 'wakes') - c4 + 1.0 }), p4 = standOn(X, YB, 'cook', 'hero', 'sw311', o4, 1), z4 = X.headZ(p4, 400);
  X.shot(YB, c4, c5, { label: '3 she wakes up hours later (back door, a dazed shrug, shocked)', cam: push(c4, c5, p4.hx + 0.2 * p4.r, p4.hy + 1.7 * p4.r, z4 * 0.97, 1.05), people: [{ ...X.who('me', p4, [[c4 - 1, 'sw311', o4]]), yaw: 0.4 }], fore: [layer(YB, 'grill')] });
  X.tops(c4, c5, [headOn(p4, 'sw311', o4, c4 - 1, ramp(w(3, 'asleep'), w(3, 'wakes')), burn(0.8))]);
  // ---------- 4 "Her back is bright red and burning hot." (bath_m): at the mirror, shocked, very red ----------
  const BM = 'bath_m', o5 = PS('shocked', { ex: 'shocked' }), p5 = standOn(X, BM, 'mir', 'hero', 'sw311', o5, 1), z5 = X.headZ(p5, 430);
  X.shot(BM, c5, c6, { label: '4 her back is bright red and burning hot (at the bathroom mirror, shocked, red)', cam: push(c5, c6, p5.hx, p5.hy + 1.3 * p5.r, z5 * 0.97, 1.06), people: [X.who('me', p5, [[c5 - 1, 'sw311', o5]])], fore: [layer(BM, 'vanity')] });
  X.tops(c5, c6, [headOn(p5, 'sw311', o5, c5 - 1, one, burn(1))]);
  // ---------- 5 "By night, blisters rise, and she shivers with a headache." (bed_teen_b): in bed, shivering, red ----------
  const BT = 'bed_teen_b', o6 = PS('lieBed', { ex: 'pain', sw: 0.5, fr: 24 }), p6 = X.place(BT, 'lieHead', 'hero', 'sw311', o6, 0.25, 1), z6 = X.headZ(p6, 420);
  X.shot(BT, c6, c7, { label: '5 by night she shivers with a headache (in bed, a red face, shivering)', cam: push(c6, c7, p6.hx + 0.5 * p6.r, p6.hy + 0.9 * p6.r, z6 * 0.97, 1.05),
    people: [{ ...X.who('me', p6, [[c6 - 1, 'sw311', o6]], { clipBelow: p6.hy + 1.1 * p6.r }), front: true, yaw: 0.5 }], fore: [layer(BT, 'blanket')] });
  X.tops(c6, c7, [headOn(p6, 'sw311', o6, c6 - 1, one, burn(1))]);
  // ---------- 6a "Her mom takes" (car_d): mom at the wheel, worried ----------
  const CD = 'car_d', qD = sit(CD, carDriver(X, CD, 'mom', -1, { ex: 'worried' })), pD = qD.p, z7 = X.headZ(pD, 400);
  X.shot(CD, c7, c8, { label: '6a her mom takes her (car front: mom at the wheel, worried)', cam: push(c7, c8, pD.hx - 0.1 * pD.r, pD.hy + 1.3 * pD.r, z7 * 0.95, 1.05), people: [X.who('mom', pD, [[c7 - 1, qD.act, qD.o]])], fore: [layer(CD, 'dash')] });
  // ---------- 6b "to the ER." (car_p): the girl in the back seat, a hand held up, wincing, red ----------
  const CP = 'car_p', o8 = PS('winceHand', { ex: 'pain' }), q8 = sit(CP, carRider(X, CP, 'hero', -1, 'sw311', o8, 'rHip')), p8 = q8.p, z8 = X.headZ(p8, 400);
  X.shot(CP, c8, c9, { label: '6b to the ER (car, back seat: the girl wincing, red face)', cam: push(c8, c9, p8.hx, p8.hy + 1.3 * p8.r, z8 * 0.97, 1.06), people: [X.who('me', p8, [[c8 - 1, 'sw311', q8.o]])], fore: [layer(CP, 'dash')] });
  X.tops(c8, c9, [headOn(p8, 'sw311', q8.o, c8 - 1, one, burn(1))]);
  // ---------- 7a "The doctor says it's a second-degree burn," (clinic_c): the two-shot, the doctor talks ----------
  const KL = 'clinic_c', o9 = PS('sitChair', { seated: 1, furn: false, ex: 'worried' }), o9d = PS('talk', { seated: 1, furn: false, beats: [0.3, 1.0, 1.6], ex: 'focus' }), q9 = seated(KL, 'patHip', 'hero', 'sw311', o9, 1), q9d = seated(KL, 'docHip', 'doc', 'sw311', o9d, -1), pP = q9.p, pDc = q9d.p;
  const z9 = min(X.headZ(pP, 300), 1080 / (abs(pDc.hx - pP.hx) + 4.6 * pP.r)), cx9 = (pP.hx - pP.r + pDc.hx + pDc.r) / 2, cy9 = (pP.hy + pDc.hy) / 2 + 1.0 * pP.r;
  X.shot(KL, c9, c10, { label: "7a the doctor says it's a second-degree burn (clinic: she sits on the table, the doctor beside her talks)", cam: X.KC(c9, [[c9, cx9, cy9, z9 * 0.97], [c10, cx9, cy9, z9 * 1.04]]),
    people: [{ ...X.who('me', pP, [[c9 - 1, 'sw311', q9.o]]), yaw: 0.5 }, { ...X.who('doc', pDc, [[c9 - 1, 'sw311', q9d.o]]), yaw: 0.5 }] });
  X.tops(c9, c10, [headOn(pP, 'sw311', q9.o, c9 - 1, one, burn(1))]);
  // ---------- 7b [board] "and her body is low on water." ----------
  X.board(B.skinBoard, c10, c11, { label: '7b board: a block of skin, a blister lifts, water drops leave and a gauge drains', bg: '#B8392E', diagram: false, cam: X.KC(c10, [[c10, 540, 960, 1.0], [c11, 540, 975, 1.05]], false) });
  // ---------- 8 "A nurse hooks her up to an IV." (er_adult_b): in bed, the nurse beside the bed, an IV bag and a tube ----------
  const EB = 'er_adult_b', o10 = PS('lieBed', { ex: 'worried' }), oN = PS('docTool', { prop: 'syringe', ex: 'focus', at: 0.05, furn: false });
  const p10 = X.place(EB, 'head', 'hero', 'sw311', o10, 0.25, 1), pN = X.place(EB, 'doc', 'nurse', 'sw311', oN, 0.25, 1), tIV = w(8, 'hooks') - 0.1;
  const z10 = min(1080 / (abs(pN.hx - p10.hx) + 3.8 * p10.r), 1920 / (abs(p10.hy - pN.hy) + 6.0 * p10.r)), cx10 = (p10.hx + pN.hx) / 2, cy10 = (pN.hy - 1.5 * pN.r + p10.hy + 3.5 * p10.r) / 2;
  X.shot(EB, c11, c12, { label: '8 a nurse hooks her up to an IV (she lies in bed, the nurse beside the bed, an IV bag and a tube)', cam: push(c11, c12, cx10, cy10, z10, 1.03),
    people: [{ ...X.who('me', p10, [[c11 - 1, 'sw311', o10]], { clipBelow: p10.hy + 1.15 * p10.r }), front: true, yaw: 0.15 }, X.who('nurse', pN, [[c11 - 1, 'sw311', oN]], { clipBelow: pt(EB, 'bedEdge')[1] })],
    fore: [layer(EB, 'mid'), (g, a, b, t) => { B.ivStand(g, (p10.hx + pN.hx) / 2 + 0.4 * p10.r, pN.hy - 2.6 * pN.r, 1.5 * p10.r, p10.hx + 0.2 * p10.r, p10.hy + 2.4 * p10.r, ss((t - tIV) / 0.3), t); }] });
  X.tops(c11, c12, [headOn(p10, 'sw311', o10, c11 - 1, one, burn(1))]);
  // ---------- 9a "Walking out, the sun comes from behind a cloud," (street_b): she walks out, the sun flares ----------
  const SB = 'street_b', R9 = PS('walk', { rate: 0.3, ex: 'worried' }), T9 = c12 - 0.3, p11 = midAt(standOn(X, SB, 'walk', 'hero', 'sw311', PS('stand'), 1), 'walk', 0.3, 1, T9, (c12 + c13) / 2, 660), z11 = X.headZ(p11, 330);
  X.shot(SB, c12, c13, { label: '9a walking out the sun comes from behind a cloud (street_b: she walks, the sun flares)', cam: push(c12, c13, 660, p11.hy + 1.9 * p11.r, z11 * 0.97, 1.04), people: [{ ...X.who('me', p11, [[T9, 'sw311', R9]]), yaw: 0.3 }] });
  X.tops(c12, c13, [headOn(p11, 'sw311', R9, T9, one, burn(1)), (g, tl, v, t) => { const H = hdAt(p11, 'sw311', t - T9, R9); B.sunGlare(g, H[0] + 3.0 * p11.r, H[1] - 3.4 * p11.r, 6 * p11.r, ss((t - (w(9, 'sun') - 0.05)) / 0.35), t); }]);
  // ---------- 9b PUNCHLINE "and she runs to the car with a towel over her head." (street_c): she runs, a striped towel over her head, the sun glaring ----------
  const SC = 'street_c', R12 = PS('run', { rate: 0.08, ex: 'worried' }), T12 = c13 - 0.3, p12 = midAt(standOn(X, SC, 'walk', 'hero', 'sw311', PS('stand'), 1), 'run', 0.08, 1, T12, (c13 + END) / 2, 800), z12 = X.headZ(p12, 300);
  X.shot(SC, c13, END, { label: '9b PUNCHLINE: she runs to the car with a towel over her head (street_c: running, a striped towel on her head, sun glare)', cam: push(c13, END, 800, p12.hy + 1.5 * p12.r, z12 * 0.97, 1.03), people: [{ ...X.who('me', p12, [[T12, 'sw311', R12]]), yaw: 0.3 }] });
  X.tops(c13, END, [headOn(p12, 'sw311', R12, T12, ramp(c13, c13 + 0.3), (g, k) => { B.burnFace(g, k); B.towelHead(g, k); }), (g, tl, v, t) => { const H = hdAt(p12, 'sw311', t - T12, R12); B.sunGlare(g, H[0] + 2.8 * p12.r, H[1] - 3.6 * p12.r, 6 * p12.r, 0.9, t); }]);
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['napped', 'sun', 'IV', 'towel', 'headphones', 'asleep', 'red', 'burning', 'blisters', 'shivers', 'headache', 'ER', 'second-degree', 'burn', 'water', 'nurse', 'cloud', 'runs'], yAt: () => 1480 });
  X.sf(w(4, 'burning') - 0.05, 'pop', -12); X.sf(w(5, 'shivers') - 0.05, 'tick', -12); X.sf(w(7, 'burn') - 0.05, 'ding', -12); X.sf(w(8, 'hooks') - 0.05, 'tick', -12); X.sf(w(9, 'cloud') + 0.05, 'ding', -10); X.sf(w(9, 'runs') - 0.05, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c13 }, beds: [[c9, c12, 'ward']] });
}
