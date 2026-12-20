// kit/wide/v3l292.js (W6t 12-20, K2/K3): s292 "What If You Worked Out While Sick". Poses ONLY from the kit, clean cuts (no pans, no orbits), no same pose back to back, no framing used twice. Models: v3l289.js, v3l278.js, v3l282.js.
// Shots (who: pose): 1a field_a hero run (frame 0) | 1b er_adult_a hero lieBed (flash) | 2a bed_teen_a hero holdCup(thermometer, seated) | 2b living_a hero armsCrossed | 3a field_a hero run (close, other way) | 3b bath_m hero shrug |
//   4a board virus -> heart | 4b bed_teen_a hero shocked (seated) | 5a car_ps hero clutchChest | 5b board ECG race | 6 kitchen_c hero stand -> fall | 7a er_adult_b hero lieBed + doc docExam | 7b board ECG jumpy |
//   8a hosp_h hero walk | 8b bed_teen_b hero lieBed | 9a field_a two teammates run (practice goes on) | 9b living_a hero sitCouch big (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carRider, carSeat, standOn, ACTIONS, CAST, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards292.js';
const ANG = ['field_a', 'er_adult_a', 'bed_teen_a', 'living_a', 'bath_m', 'car_ps', 'kitchen_c', 'er_adult_b', 'hosp_h', 'bed_teen_b'];
const X = await S0('s292-worked-out-sick', ANG);
const { sin, cos, min, max, PI, abs } = Math;
const HE = { ...REAL_CAST.guyB, hair: 'quiff', beard: null, s: 0.96 };   // a TEEN athlete: no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#D23A30', pants: '#2A2E3A', shoe: '#F4F2EC' };
CAST.tm1 = { ...REAL_CAST.guyC, beard: null, kind: 'tee', top: '#2F6FD8', pants: '#2A2E3A', s: 0.96 };
CAST.tm2 = { ...REAL_CAST.guyE, kind: 'tee', top: '#2F6FD8', pants: '#2A2E3A', s: 0.96 };
CAST.doc = { ...REAL_CAST.docA };
addProp('thermo292', 12, 'h', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { g.rotate(-PI / 2); B.thermoArt(g); } });
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw292 = (t, o = {}) => { const { sw = 0.2, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (!Number.isFinite(P.dx)) { console.log('DX-NAN', r.pose, t, P.dx); P.dx = t * 100 * (r.rate || 1); } return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  // measured in the cloud dry (12-20): run travels ~2570 px/s per unit of rate, walk ~586 px/s; so a fixed camera at C and the runner centred there at the middle of the shot
  const V = { run: 2570, walk: 586 };
  const midAt = (p, kind, rate, f, T, tm, C) => slide(p, (C - f * V[kind] * rate * (tm - T)) - p.hx);
  const SK = HE.skin;
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c3 = w(2, 'but') - 0.05, c4 = L0(3), c5 = w(3, 'while') - 0.05, c6 = L0(4), c7 = w(4, 'and') - 0.05, c8 = L0(5), c9 = w(5, 'and') - 0.05, c10 = L0(6), c11 = L0(7), c12 = w(7, 'swollen') - 0.05, c13 = L0(8), c14 = w(8, 'hooked') - 0.05, c15 = L0(9), c16 = w(9, 'missed') - 0.3;
  const tFall = w(6, 'collapses') - 0.1;
  // ---------- V1a FRAME 0 "This guy worked out while sick" (field_a): he sprints across the field ----------
  const FD = 'field_a', R1 = PS('run', { rate: 0.12 }), T1 = -0.3, p1 = midAt(standOn(X, FD, 'field', 'hero', 'sw292', PS('stand'), 1), 'run', 0.12, 1, T1, c1 / 2, 800), z1 = X.headZ(p1, 300);
  X.shot(FD, 0, c1, { label: '1a he sprints across the field (frame 0)', cam: X.KC(0, [[0, 800, p1.hy + 1.9 * p1.r, z1 * 0.97], [c1, 800, p1.hy + 1.85 * p1.r, z1 * 1.03]]),
    people: [{ ...X.who('me', p1, [[T1, 'pose', R1]]), yaw: 0.3 }] });
  // ---------- V1b "and almost died. Here's why." (er_adult_a flash-forward): in the ER bed, in pain ----------
  const EA = 'er_adult_a', o2 = PS('lieBed', { ex: 'pain' }), p2 = X.place(EA, 'head', 'hero', 'sw292', o2, 0.25, 1), z2 = X.headZ(p2, 385);
  X.shot(EA, c1, c2, { label: '1b and almost died (flash-forward, in the ER bed)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 0.5 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw292', o2]], { clipBelow: p2.hy + 0.95 * p2.r }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V2a "He has a fever," (bed_teen_a): on the bed edge he holds up a thermometer ----------
  const BA = 'bed_teen_a', o3 = PS('holdCup', { prop: 'thermo292', seated: 1, furn: false, at: 0.1, ex: 'worried' }), q3 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw292', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 330);
  X.shot(BA, c2, c3, { label: '2a he has a fever (on the bed edge, holds up a thermometer)', cam: push(c2, c3, p3.hx + 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3 * 0.97, 1.06),
    people: [X.who('me', p3, [[c2 - 1, 'sw292', q3.o]])], fore: [layer(BA, 'mid')] });
  // ---------- V2b "but he refuses to miss a single practice." (living_a): arms crossed, stubborn, sports bag at his feet ----------
  const LA = 'living_a', o4 = PS('armsCrossed', { ex: 'determined' }), p4 = standOn(X, LA, 'floor', 'hero', 'sw292', o4, -1), z4 = X.headZ(p4, 400);
  X.shot(LA, c3, c4, { label: '2b but he refuses to miss practice (arms crossed)', cam: push(c3, c4, p4.hx - 0.3 * p4.r, p4.hy + 1.3 * p4.r, z4 * 0.97, 1.05),
    people: [X.who('me', p4, [[c3 - 1, 'sw292', o4]])] });
  // ---------- V3a "He runs sprint after sprint" (field_a, closer, the other way) ----------
  const R3 = PS('run', { rate: 0.12 }), T3 = c4 - 0.3, p5 = midAt(standOn(X, FD, 'field', 'hero', 'sw292', PS('stand'), -1), 'run', 0.12, -1, T3, (c4 + c5) / 2, 780), z5 = X.headZ(p5, 340);
  X.shot(FD, c4, c5, { label: '3a sprint after sprint (closer, running the other way)', cam: X.KC(c4, [[c4, 780, p5.hy + 1.9 * p5.r, z5 * 0.97], [c5, 780, p5.hy + 1.85 * p5.r, z5 * 1.03]]),
    people: [{ ...X.who('me', p5, [[T3, 'pose', R3]]), yaw: 0.3 }] });
  // ---------- V3b "while the virus is still in his body." (bath_m): at the bathroom mirror, worn out ----------
  const LB = 'bath_m', o6 = PS('shrug', { ex: 'worried', hold: 1.2, at: 0.1 }), p6 = standOn(X, LB, 'mir', 'hero', 'sw292', o6, 1), z6 = X.headZ(p6, 330);
  X.shot(LB, c5, c6, { label: '3b while the virus is still in his body (worn out at the bathroom mirror)', cam: push(c5, c6, p6.hx, p6.hy + 1.3 * p6.r, z6 * 0.97, 1.06),
    people: [X.who('me', p6, [[c5 - 1, 'sw292', o6]])], fore: [layer(LB, 'vanity')] });
  // ---------- V4a "The virus reaches his heart," [board] ----------
  X.board(B.virusBoard, c6, c7, { label: '4a board: virus balls reach the heart and cling to it', bg: '#5A1A3A', diagram: false, cam: X.KC(c6, [[c6, 540, 960, 1.0], [c7, 540, 975, 1.05]], false) });
  // ---------- V4b "and the heart muscle swells." (bed_teen_a, close): he freezes, startled, feeling it ----------
  const o7 = PS('shocked', { seated: 1, furn: false, at: 0.1, ex: 'worried' }), q7 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw292', o7, 1), p7 = q7.p, z7 = X.headZ(p7, 440);
  X.shot(BA, c7, c8, { label: '4b and the heart muscle swells (close on the bed edge, startled)', cam: push(c7, c8, p7.hx - 0.2 * p7.r, p7.hy + 1.0 * p7.r, z7 * 0.97, 1.05),
    people: [X.who('me', p7, [[c7 - 1, 'sw292', q7.o]])], fore: [layer(BA, 'mid')] });
  // ---------- V5a "Riding home, his chest aches," (car_ps): in the passenger seat, a hand on his chest ----------
  const CP = 'car_ps', q8 = (() => { const q = carRider(X, CP, 'hero', 1, 'sw292', PS('clutchChest', { furn: false, at: 0.2, ex: 'pain' })); (SE[CP] = SE[CP] || []).push(carSeat(X, q)); return q; })(), p8 = q8.p, z8 = X.headZ(p8, 380);
  X.shot(CP, c8, c9, { label: '5a riding home, his chest aches (car, hand on his chest)', cam: push(c8, c9, p8.hx + 0.5 * p8.r, p8.hy + 1.3 * p8.r, z8 * 0.97, 1.05),
    people: [X.who('me', p8, [[c8 - 1, 'sw292', q8.o]])], fore: [layer(CP, 'console')] });
  // ---------- V5b "and his heart races." [board] ----------
  X.board(B.ecgBoard, c9, c10, { label: '5b board: the heart monitor line races, the number climbs', bg: '#0E3A3A', diagram: false, o: { irr: false }, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 975, 1.05]], false) });
  // ---------- V6 "In the kitchen, he gets dizzy and collapses." (kitchen_c): he sways, then drops to the tiles ----------
  const KC = 'kitchen_c', o9 = PS('stand', { ex: 'worried' }), o9f = PS('fall', { ex: 'pain', stay: 1, at: 0.05 }), p9 = standOn(X, KC, 'counter', 'hero', 'sw292', o9, 1), z9 = X.headZ(p9, 300);
  X.shot(KC, c10, c11, { label: '6 in the kitchen he gets dizzy and collapses', cam: X.KC(c10, [[c10, p9.hx - 0.3 * p9.r, p9.hy + 1.4 * p9.r, z9 * 1.0], [tFall - 0.2, p9.hx - 0.3 * p9.r, p9.hy + 1.4 * p9.r, z9 * 1.04], [tFall + 0.5, p9.hx - 0.6 * p9.r, p9.hy + 1.9 * p9.r, z9 * 0.8], [c11, p9.hx - 0.6 * p9.r, p9.hy + 1.9 * p9.r, z9 * 0.85]]),
    people: [{ ...X.who('me', p9, [[c10 - 1, 'pose', o9], [tFall, 'pose', o9f]]), yaw: 0.45 }] });
  // ---------- V7a "At the ER, doctors find his swollen heart" (er_adult_b): in the ER bed, the doctor listens with a stethoscope ----------
  const EB = 'er_adult_b', o10 = PS('lieBed', { ex: 'worried' }), oD = PS('docExam', { ex: 'focus' }), pp = X.place(EB, 'head', 'hero', 'sw292', o10, 0.25, 1), pd = X.place(EB, 'doc', 'doc', 'sw292', oD, 0.25, 1);
  const zD = min(X.headZ(pd, 330), 1080 / (abs(pp.hx - pd.hx) + 3 * pd.r)), cxD = (pp.hx + pd.hx) / 2, cyD = (pp.hy + pd.hy) / 2 + 0.6 * pd.r;
  X.shot(EB, c11, c12, { label: '7a at the ER, the doctor listens to his heart (ER bed)', cam: push(c11, c12, cxD, cyD, zD, 1.04),
    people: [X.who('doc', pd, [[c11 - 1, 'sw292', oD]], { clipBelow: pt(EB, 'bedEdge')[1] }), { ...X.who('me', pp, [[c11 - 1, 'sw292', o10]], { clipBelow: pp.hy + pp.r * 0.95 }), front: true }], fore: [layer(EB, 'mid')] });
  // ---------- V7b "his swollen heart beating all wrong." [board] ----------
  X.board(B.ecgBoard, c12, c13, { label: '7b board: the monitor line is jumpy and uneven', bg: '#0E3A3A', diagram: false, o: { irr: true }, cam: X.KC(c12, [[c12, 540, 960, 1.04], [c13, 540, 985, 1.0]], false) });
  // ---------- V8a "He spends a week in the hospital," (hosp_h): he walks slowly down the corridor ----------
  const HH = 'hosp_h', o11 = PS('walk', { rate: 0.35 }), T11 = c13 - 0.3, p11 = midAt(standOn(X, HH, 'push', 'hero', 'sw292', PS('stand'), 1), 'walk', 0.35, 1, T11, (c13 + c14) / 2, 580), z11 = X.headZ(p11, 300);
  X.shot(HH, c13, c14, { label: '8a he spends a week in the hospital (walks slowly down the corridor)', cam: X.KC(c13, [[c13, 580, p11.hy + 2.2 * p11.r, z11 * 0.97], [c14, 580, p11.hy + 2.15 * p11.r, z11 * 1.03]]),
    people: [X.who('me', p11, [[T11, 'pose', o11]])] });
  // ---------- V8b "hooked to a heart monitor." (bed_teen_b): in bed, shoulders + arms above the blanket ----------
  const BB = 'bed_teen_b', o12 = PS('lieBed', { ex: 'worried' }), p12 = X.place(BB, 'lieHead', 'hero', 'sw292', o12, 0.25, 1), z12 = X.headZ(p12, 400);
  X.shot(BB, c14, c15, { label: '8b hooked to a heart monitor (in bed)', cam: push(c14, c15, p12.hx + 0.5 * p12.r, p12.hy + 1.2 * p12.r, z12 * 0.97, 1.05),
    people: [{ ...X.who('me', p12, [[c14 - 1, 'sw292', o12]], { clipBelow: p12.hy + 1.5 * p12.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- V9a "He didn't want to miss one practice." (field_a, wide): his team keeps practicing without him ----------
  const R13 = PS('run', { rate: 0.1 }), R14 = PS('run', { rate: 0.13 }), T13 = c15 - 0.3, tm13 = (c15 + c16) / 2;
  const p13 = midAt(standOn(X, FD, 'field', 'tm1', 'sw292', PS('stand'), 1), 'run', 0.1, 1, T13, tm13, 560), p14 = midAt(standOn(X, FD, 'field', 'tm2', 'sw292', PS('stand'), 1), 'run', 0.13, 1, T13, tm13, 1060), z13 = X.headZ(p13, 300);
  const cy13 = Math.min(p13.hy + 2.6 * p13.r, 2880 - 960 / (z13 * 0.97) - 8);
  X.shot(FD, c15, c16, { label: '9a he did not want to miss one practice (his teammates run on without him, wide)', cam: X.KC(c15, [[c15, 810, cy13, z13 * 0.97], [c16, 810, cy13, z13 * 1.0]]),
    people: [X.who('tm1', p13, [[T13, 'pose', R13]]), X.who('tm2', p14, [[T13, 'pose', R14]])] });
  // ---------- V9b "He missed the whole season." (living_a) THE PUNCHLINE: on the couch, big, in his team jersey, the team on TV without him ----------
  const o15 = PS('sitCouch', { ex: 'sad', at: 0.1 }), q15 = seated(LA, 'couchHip', 'hero', 'sw292', o15, 1), p15 = q15.p, z15 = X.headZ(p15, 330);
  X.shot(LA, c16, END, { label: '9b he missed the whole season (on the couch, big, watching his team on TV)', cam: push(c16, END, p15.hx + 0.2 * p15.r, p15.hy + 1.6 * p15.r, z15 * 0.97, 1.05),
    people: [X.who('me', p15, [[c16 - 1, 'sw292', q15.o]])], fore: [layer(LA, 'table')] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ px: 62, em: ['worked', 'sick', 'died', 'fever', 'practice', 'sprint', 'virus', 'heart', 'swells', 'chest', 'races', 'collapses', 'swollen', 'wrong', 'week', 'monitor', 'season'], yAt: () => 1480 });
  X.sf(w(4, 'swells') - 0.05, 'pop', -12); X.sf(tFall + 0.35, 'thump', -9); X.sf(w(7, 'wrong') - 0.1, 'pop', -12);
  return X.done({ music: { t0: 0, t1: c16 }, beds: [[c13, c15, 'ward']] });
}
