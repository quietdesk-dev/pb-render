// kit/wide/v3l296.js (W6w 12-20, K2/K3): s296 "What If You Iced Your Ankle Too Long". Poses ONLY from the K2/K3 pose kit (wrappers change only head/face), clean cuts (no pans, no orbits),
// no same pose back to back, no framing used twice, no two boards in a row. Models: v3l294.js, v3l291.js, v3l289.js, v3l287.js.
// Shots (who: pose): 1a living_a hero sitCouch + zoom ring ankle/peas (frame 0) | 1b er2_c hero lieBed (flash) | 2a field_a hero cheer->fall (twist) | 2b kitchen_e hero holdUp peas |
//   3a living_a(2) hero holdUp peas (seated) | 3b board bag on bare skin | 4a living_b hero sitCouch asleep | 4b board clock 3 turns | 5a bed_door hero shocked | 6a bed_teen_b hero lieBed |
//   6b board blisters | 7a clinic_c hero sitChair + doc talk | 7b board numb/frost | 8a street_c hero crutches | 8b bed_teen_a hero thinking (seated, wrapped ankle) |
//   9 kitchen_b hero shrug BIG + mom holdUp peas + bowl of hot peas + zoom ring: bag = bowl.
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards296.js';
const ANG = ['living_a', 'er2_c', 'field_a', 'kitchen_e', 'living_b', 'bed_door', 'bed_teen_b', 'clinic_c', 'street_c', 'bed_teen_a', 'kitchen_b'];
const X = await S0('s296-iced-his-ankle', ANG);
const { sin, cos, max, min, PI, abs, hypot } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', beard: null, s: 0.96 };   // a TEEN hurt in gym class: no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#3FA8E8', pants: '#2F3A5A' };
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'long', kind: 'sweater', top: '#E8704A', pants: '#3A3F5A', s: 1.02 };   // family: his skin + hair
CAST.doc = { ...REAL_CAST.docA };
const SK = HE.skin;
const PS = (pose, o = {}) => ({ pose, ...o });
ACTIONS.sw296 = (t, o = {}) => { const { sw = 0.2, ex2, exAt = 0, ...r } = o, P = ACTIONS.pose(t, r); P.head += sw * 0.3 * sin(t * 3.1); if (ex2 && t >= exAt) P.ex = ex2; return P; };
ACTIONS.rock296 = (t, o = {}) => { const { amp = 1, ...r } = o, P = ACTIONS.pose(t, r); P.head += amp * 0.1 * sin(t * 9); P.lean += amp * 0.04 * sin(t * 7); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const zoomAt = (p, act, o, t0, inner, { on = 0, rk = 0.8, dxk = 1.05, dyk = 0.5, joint = 'CF', others = [], dir = 0, cam = null } = {}) => (g, a, b, t) => {
    const k = on == null ? 1 : ss((t - on) / 0.25); if (k <= 0) return;
    const H = X.jointAt(p, act, t - t0, o, joint), r = rk * p.r, d = dir || (H[0] >= p.hx ? 1 : -1); const xmax = cam ? cam[0] + 540 / (cam[1] * 1.08) - r - 24 : 1e9, xmin = cam ? cam[0] - 540 / (cam[1] * 1.08) + r + 24 : -1e9; let cx = max(xmin, min(H[0] + d * dxk * r, xmax)), cy = H[1] - dyk * r;
    const heads = [p, ...others], far = () => heads.every((h) => hypot(cx - h.hx, cy - h.hy) > 1.35 * h.r + r * 1.05); for (let i = 0; i < 40 && !far(); i++) cy += 0.1 * p.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.clip(); inner(g, r * 0.93, t); g.restore(); g.restore(); };
  // ---- cut times (absolute seconds) ----
  const c1 = w(1, 'he') - 0.05, c2 = L0(2), c3 = w(2, 'so') - 0.05, c4 = L0(3), c5 = w(3, 'right') - 0.05, c6 = L0(4), c7 = w(4, 'with') - 0.05, c9 = w(5, 'hours') + 0.25, c10 = L0(6), c11 = w(6, 'cover') - 0.05,
    c12 = L0(7), c13 = w(7, 'skin') + 0.1, c14 = L0(8), c15 = w(8, 'keep') - 0.05, c16 = L0(9);
  // ---------- V1a FRAME 0 "This guy iced his ankle" (living_a): on the couch, shivering; a zoom ring beside his hand shows the peas bag on his bare ankle ----------
  const LA = 'living_a', o1 = PS('sitCouch', { seated: 1, furn: false, at: 0.1, ex: 'pain' }), q1 = seated(LA, 'couchHip', 'hero', 'rock296', o1, 1), p1 = q1.p, z1 = X.headZ(p1, 330);
  const cam1 = [p1.hx - 0.6 * p1.r, z1 * 0.9];
  X.shot(LA, 0, c1, { label: '1a iced his ankle (couch: he shivers, a ring shows the peas bag on his bare ankle) (frame 0)', cam: push(0, c1, p1.hx - 0.6 * p1.r, p1.hy + 1.5 * p1.r, z1 * 0.88, 1.05),
    people: [X.who('me', p1, [[-1, 'rock296', { ...q1.o, amp: 4 }]])], fore: [layer(LA, 'table'), zoomAt(p1, 'rock296', q1.o, -1, (g, r, t) => B.ringAnkle(g, r, t), { on: null, rk: 1.3, dxk: 1.9, dyk: 0.1, others: [], cam: cam1 })] });
  // ---------- V1b "frostbite. Here's why." (er2_c flash-forward): in the ER bed, pain ----------
  const E2 = 'er2_c', o2 = PS('lieBed', { ex: 'worried' }), p2 = X.place(E2, 'head', 'hero', 'sw296', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.shot(E2, c1, c2, { label: '1b frostbite (flash-forward: in the ER bed, worried)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 0.6 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw296', o2]], { clipBelow: p2.hy + 1.15 * p2.r }), front: true }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- V2a "He twists his ankle in gym," (field_a): he lands from a jump, his ankle gives, he falls ----------
  const FD = 'field_a', tF = w(2, 'twists') + 0.1, o3a = PS('cheer', { at: 0.05, ex: 'happy' }), o3b = PS('fall', { stay: 1, ex: 'pain', at: 0.05 }), p3 = slide(standOn(X, FD, 'field', 'hero', 'sw296', o3a, -1), 80), z3 = X.headZ(p3, 270);
  X.shot(FD, c2, c3, { label: '2a he twists his ankle in gym (field wide, high: he lands, his ankle gives, he falls)', cam: push(c2, c3, p3.hx, p3.hy + 3.1 * p3.r, z3 * 0.97, 1.04), people: [X.who('me', p3, [[c2 - 1, 'sw296', o3a], [tF, 'sw296', o3b]])] });
  // ---------- V2b "he grabs frozen peas from the freezer." (kitchen_e): he holds up the bag of peas ----------
  const KE = 'kitchen_e', o4 = PS('holdUp', { prop: 'peas296', ex: 'determined', at: 0.15 }), p4 = X.place(KE, 'fridgeHead', 'hero', 'sw296', o4, 0.25, 1), z4 = X.headZ(p4, 400);
  X.shot(KE, c3, c4, { label: '2b he grabs frozen peas from the freezer (kitchen: he holds up the bag)', cam: push(c3, c4, p4.hx - 0.2 * p4.r, p4.hy + 1.1 * p4.r, z4 * 0.97, 1.05), people: [X.who('me', p4, [[c3 - 1, 'sw296', o4]])] });
  // ---------- V3a "He puts the bag" (living_a, the other end of the couch): he holds the bag over his leg ----------
  const o5 = PS('holdUp', { seated: 1, furn: false, prop: 'peas296', at: 0.1, ex: 'determined' }), q5 = seated(LA, 'couchHip2', 'hero', 'sw296', o5, -1), p5 = q5.p, z5 = X.headZ(p5, 420);
  X.shot(LA, c4, c5, { label: '3a he puts the bag (living room, the right end of the couch: he holds the bag of peas)', cam: push(c4, c5, p5.hx + 0.5 * p5.r, p5.hy + 1.3 * p5.r, z5 * 0.97, 1.06), people: [X.who('me', p5, [[c4 - 1, 'sw296', q5.o]])], fore: [layer(LA, 'table')] });
  // ---------- V3b [board] "right on his skin, and starts a movie." ----------
  X.board(B.ankleBoard, c5, c6, { label: '3b board: the peas bag lands on his bare ankle, frost creeps out', bg: '#1E3A7A', diagram: false, o: { skin: SK, mode: 'bag' }, cam: X.KC(c5, [[c5, 540, 960, 1.0], [c6, 540, 975, 1.05]], false) });
  // ---------- V4a "Halfway through, he falls asleep" (living_b): asleep on the couch, head back ----------
  const LB = 'living_b', o6 = PS('sitCouch', { seated: 1, furn: false, at: 0.1, ex: 'tired', ex2: 'asleep', exAt: w(4, 'falls') - c6 + 0.1, sw: 0.6 }), q6 = seated(LB, 'couchHip', 'hero', 'sw296', o6, 1), p6 = q6.p, z6 = X.headZ(p6, 420);
  X.shot(LB, c6, c7, { label: '4a he falls asleep (living room, from the front: eyes shut)', cam: push(c6, c7, p6.hx + 0.3 * p6.r, p6.hy + 1.3 * p6.r, z6 * 0.97, 1.06), people: [X.who('me', p6, [[c6 - 1, 'sw296', q6.o]])], fore: [layer(LB, 'couch')] });
  // ---------- V4b [board] "with the bag still on. Three hours later," ----------
  X.board(B.ankleBoard, c7, c9, { label: '4b board: the bag is still on, a clock sweeps three hours', bg: '#2E3A7A', diagram: false, o: { skin: SK, mode: 'clock' }, cam: X.KC(c7, [[c7, 540, 960, 1.0], [c9, 540, 975, 1.05]], false) });
  // ---------- V5a "he can't feel his ankle at all." (bed_door): standing at the foot of his bed, shocked, staring down ----------
  const BD = 'bed_door', ftD = pt(BD, 'footTop')[1], o7 = PS('shocked', { ex: 'worried', at: 0.1 }), p7 = X.place(BD, 'momHead', 'hero', 'sw296', o7, 0.25, 1), z7 = X.headZ(p7, 430);
  X.shot(BD, c9, c10, { label: "5a he can't feel his ankle at all (bedroom: at the foot of his bed, shocked)", cam: push(c9, c10, p7.hx + 0.4 * p7.r, p7.hy + 1.3 * p7.r, z7 * 0.97, 1.05), people: [X.who('me', p7, [[c9 - 1, 'sw296', o7]], { clipBelow: ftD + 2 })], fore: [layer(BD, 'foot')] });
  // ---------- V6a "By morning, big blisters" (bed_teen_b): sitting up in bed, wincing ----------
  const BB = 'bed_teen_b', o8 = PS('lieBed', { ex: 'pain' }), p8 = X.place(BB, 'lieHead', 'hero', 'sw296', o8, 0.25, 1), z8 = X.headZ(p8, 400);
  X.shot(BB, c10, c11, { label: '6a by morning (in bed, wincing)', cam: push(c10, c11, p8.hx + 0.5 * p8.r, p8.hy + 1.2 * p8.r, z8 * 0.97, 1.05),
    people: [{ ...X.who('me', p8, [[c10 - 1, 'sw296', o8]], { clipBelow: p8.hy + 1.5 * p8.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- V6b [board] "cover the spot where the bag was." ----------
  X.board(B.ankleBoard, c11, c12, { label: '6b board: pale blisters swell on the red patch where the bag was', bg: '#7A3A7A', diagram: false, o: { skin: SK, mode: 'blister' }, cam: X.KC(c11, [[c11, 540, 960, 1.0], [c12, 540, 975, 1.05]], false) });
  // ---------- V7a "The doctor says the ice froze his skin," (clinic_c): he sits on the exam table, the doctor talks ----------
  const CC = 'clinic_c', o9 = PS('sitChair', { seated: 1, furn: false, dangle: 1, at: 0.1, ex: 'worried' }), o9d = PS('shrug', { seated: 1, furn: false, at: 0.3, hold: 1.4, ex: 'flat' }), q9 = seated(CC, 'patHip', 'hero', 'sw296', o9, 1), p9 = q9.p, q9d = seated(CC, 'docHip', 'doc', 'sw296', o9d, -1), pD = q9d.p;
  const z9 = min(X.headZ(p9, 300), 1080 / (abs(p9.hx - pD.hx) + 3.2 * p9.r)), cx9 = (p9.hx + pD.hx) / 2, cy9 = max(960 / z9, (p9.hy + pD.hy) / 2 + 0.7 * p9.r);
  X.shot(CC, c12, c13, { label: '7a the doctor says the ice froze his skin (clinic: he sits on the exam table, the doctor talks)', cam: push(c12, c13, cx9, cy9, z9 * 0.98, 1.05),
    people: [X.who('doc', pD, [[c12 - 1, 'sw296', q9d.o]]), X.who('me', p9, [[c12 - 1, 'sw296', q9.o]])] });
  // ---------- V7b [board] "like frostbite." ----------
  X.board(B.ankleBoard, c13, c14, { label: '7b board: the ankle goes grey-blue, a poke gets no feeling (frostbite)', bg: '#4A5E8A', diagram: false, o: { skin: SK, mode: 'numb', sleeve: CAST.hero.top }, cam: X.KC(c13, [[c13, 540, 960, 1.0], [c14, 540, 975, 1.05]], false) });
  // ---------- V8a "He has to wrap it" (street_c): on crutches, waist-up ----------
  const SC = 'street_c', o10 = PS('crutches', { walk: 1, rate: 0.5, ex: 'pain' }), p10 = standOn(X, SC, 'walk', 'hero', 'sw296', o10, 1), z10 = X.headZ(p10, 360);
  X.shot(SC, c14, c15, { label: '8a he has to wrap it (street, waist-up: on crutches, wincing)', cam: push(c14, c15, p10.hx + 0.2 * p10.r, p10.hy + 1.6 * p10.r, z10 * 0.97, 1.05), people: [X.who('me', p10, [[c14 - 1, 'sw296', o10]])] });
  // ---------- V8b "and keep off it for weeks." (bed_teen_a): sitting on the bed edge, glum, the wrapped ankle ----------
  const BA = 'bed_teen_a', o11 = PS('phone', { seated: 1, furn: false, at: 0.1, ex: 'sad' }), q11 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw296', o11, 1), p11 = q11.p, z11 = X.headZ(p11, 420);
  const wrap = (g, a, b, t) => { const A = X.jointAt(p11, 'sw296', t - (c15 - 1), q11.o, 'AF'); B.wrapAnkle(g, A[0] - 0.05 * p11.r * p11.f, A[1] - 0.2 * p11.r, p11.r, ss((t - c15) / 0.3)); };
  X.shot(BA, c15, c16, { label: '8b keep off it for weeks (bed edge: sad, a wrapped ankle)', cam: push(c15, c16, p11.hx + 0.1 * p11.r, p11.hy + 2.2 * p11.r, z11 * 0.9, 1.05), people: [X.who('me', p11, [[c15 - 1, 'sw296', q11.o]])], fore: [wrap] });
  // ---------- V9 THE PUNCHLINE "his mom cooked dinner with the same bag of peas." (kitchen_b): he holds his head, BIG; mom holds up the bag; a bowl of hot peas; zoom ring: bag = bowl ----------
  const KB = 'kitchen_b', o12 = PS('shrug', { seated: 1, furn: false, at: 0.1, hold: 3, ex: 'shocked', mouth: 0.4 }), q12 = seated(KB, 'seatHip', 'hero', 'sw296', o12, 1), p12 = q12.p;
  const sh = pt(KB, 'seatHead'), o12m = PS('holdUp', { prop: 'peas296', ex: 'happy', at: 0.1 }), pM = X.place(KB, [sh[0] + 2.7 * p12.r, sh[1] - 0.5 * p12.r, ppm(KB, 'seatHead')], 'mom', 'sw296', o12m, 0.25, -1), pl = pt(KB, 'plate');
  const z12 = min(X.headZ(p12, 420), 1080 / (abs(p12.hx - pM.hx) + 3.6 * p12.r)), cx12 = (p12.hx + pM.hx) / 2, cy12 = max(960 / z12, p12.hy + 0.8 * p12.r), tR = w(9, 'same') - 0.1;
  const kcx = cx12, kcy = cy12, zz = z12 * 0.98, cam12 = X.KC(c16, [[c16, kcx, kcy, zz], [tR - 0.02, kcx, kcy, zz * 1.01], [tR + 0.25, kcx - 0.15 * p12.r, kcy, zz * 1.25], [END, kcx - 0.15 * p12.r, kcy, zz * 1.28]]);
  X.shot(KB, c16, END, { label: '9 PUNCHLINE: he shrugs, big; mom holds up the same bag; a bowl of hot peas on the table; framing change + ring: the bag = the bowl', cam: cam12,
    people: [X.who('mom', pM, [[c16 - 1, 'sw296', o12m]], { clipBelow: pl[1] }), X.who('me', p12, [[c16 - 1, 'sw296', q12.o]])],
    fore: [layer(KB, 'mid'), (g, a, b, t) => B.bowlPeas(g, p12.hx + 1.45 * p12.r, pl[1] + 0.3 * p12.r, 2.5 * p12.r, t, ss((t - w(9, 'cooked')) / 0.3)),
      zoomAt(p12, 'sw296', q12.o, c16 - 1, (g, r, t) => B.ringPunch(g, r, t, 1), { on: tR, rk: 1.4, dxk: 1.6, dyk: 0.1, others: [pM], dir: 1, cam: [kcx - 0.15 * p12.r, zz * 1.28] })] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['iced', 'frostbite', 'peas', 'asleep', 'blisters', 'froze', 'wrap', 'same'], yAt: () => 1480 });
  X.sf(w(2, 'twists') + 0.1, 'thump', -9); X.sf(w(3, 'bag') - 0.05, 'pop', -11); X.sf(c7, 'tick', -12); X.sf(w(6, 'blisters'), 'pop', -12); X.sf(w(7, 'froze'), 'ding', -12); X.sf(tR, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c16 }, beds: [[c12, c13, 'ward']] });
}
