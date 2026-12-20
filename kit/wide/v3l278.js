// kit/wide/v3l278.js (W6c 12-20, K2): s278 "What If You Sprinted Across the Street". Poses ONLY from the K2 pose kit, clean cuts (no whips, no pans, no orbits), no same pose back to back.
// Shot list (hero pose): 1 run street_b_walk | 2 point (propped) ER | 3a lieBed bed_teen_b | 3b clock insert | 3c shocked bed_door (jumps out) | 4a signal insert street_b | 4b run street_c |
//   5 board: crosswalk from above (the kick) | 6 shocked -> shrug street_b | 7 board: the heel cord snaps | 8 fall street_c | 9 sitChair car_ps | 10 mom drive car_s | 11 clinic two-shot (point + doc exam) |
//   12 board: squeeze test | 13 sitCouch living_a | 14 boot insert | 15 board: timetable "?" | 16 shrug field_a (Gym, hero big, boot + crutches).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import * as B from '../lib/boards278.js';
const ANG = ['street_b_walk', 'er2_c', 'bed_teen_b', 'bed_door', 'street_b', 'street_c', 'car_ps', 'car_s', 'clinic_d', 'living_a', 'field_a'];
const X = await S0('s278-ran-across-street', ANG);
const { sin, min, max, PI, hypot } = Math;
const HE = { ...REAL_CAST.guyA, hair: 'curly', s: 0.96 };   // W6d 12-20: a TEEN (school story): no beard, no bald head, no glasses
CAST.hero = { ...HE, kind: 'tee', top: '#2FB8E8', pants: '#2A3E7A' };
CAST.mom = { ...REAL_CAST.girlA, skin: HE.skin, hairCol: HE.hairCol, brow: HE.hairCol, hair: 'long', kind: 'sweater', top: '#E8704A', pants: '#3A3F5A', s: 1.02 };   // family: his skin + hair
CAST.doc = { ...REAL_CAST.docA };
const PS = (pose, o = {}) => ({ pose, ...o });
// sw278: a kit pose with a small head sway (head only; the arms stay the kit's) so nobody is frozen
ACTIONS.sw278 = (t, o = {}) => { const P = ACTIONS.pose(t, o); P.head += (o.sw ?? 0.2) * sin(t * 3.1); return P; };
export default function spec() {
  const { w } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const slide = (p, dx) => { p.x += dx; p.hx += dx; p.chest = [p.chest[0] + dx, p.chest[1]]; p.belly = [p.belly[0] + dx, p.belly[1]]; return p; };
  const JX = (p, act, o, t0, nm = 'Hd') => (t) => { const J = X.jointAt(p, act, t - t0, o, nm), d = (ACTIONS[act](t - t0, o).dx || 0) * p.f * p.sc; return [J[0] + d, J[1]]; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const SK = HE.skin;
  // ---- word times ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, "here's") - 0.05, c3 = w(2, 'late') - 0.05, c4 = w(2, 'jumps') - 0.05, c5 = w(3, 'walk') - 0.05, c6 = w(3, 'and') - 0.05, c7 = w(4, 'across') - 0.05, c8 = w(4, 'leg') - 0.05 + 0.25;
  const c9 = w(5, 'achilles') + 0.2, c10 = w(5, 'snapped') + 0.02, c11 = w(6, "can't") - 0.05, c12 = w(6, 'so') - 0.05, c13 = w(7, 'the') - 0.05, c14 = w(7, 'squeezes') + 0.25;
  const c15 = w(8, 'he') - 0.05, c16 = w(8, 'boot') - 0.05, c17 = w(9, 'and') - 0.05, c18 = w(9, 'rushing') + 0.35;
  // ---------- V1 FRAME 0 "This guy ran across the street" (street_b_walk): he sprints along the crosswalk (tracked) ----------
  const SW = 'street_b_walk', R1 = PS('run', { rate: 0.35 }), T1 = -0.3, p1 = slide(standOn(X, SW, 'walk', 'hero', 'pose', R1, 1), -90), z1 = X.headZ(p1, 340), hx1 = (t) => JX(p1, 'pose', R1, T1)(t)[0];
  X.shot(SW, 0, c1, { label: '1 he sprints across the street (frame 0)', cam: X.KC(0, [[0, hx1(0) + 0.3 * p1.r, p1.hy + 1.9 * p1.r, z1 * 0.97], [c1, hx1(c1) + 0.3 * p1.r, p1.hy + 1.8 * p1.r, z1 * 1.04, (u) => u]]),
    people: [{ ...X.who('me', p1, [[T1, 'sw278', R1]]), yaw: 0.4 }] });
  // ---------- V2 "and needed surgery." (er2_c flash-forward): propped up in the ER bed, pointing at his leg in pain ----------
  const E2 = 'er2_c', o2 = PS('point', { seated: 1, furn: false, bed: 1, ex: 'pain' }), q0 = X.place(E2, 'head', 'hero', 'pose', o2, 0.25, 1), hd2 = pt(E2, 'head'), p2 = X.place(E2, [hd2[0] - 0.4 * q0.r, hd2[1] - 1.7 * q0.r, ppm(E2, 'head')], 'hero', 'pose', o2, 0.25, 1), z2 = X.headZ(p2, 380); sit(E2, { p: p2, act: 'pose', o: o2 });
  X.shot(E2, c1, c2, { label: '2 needed surgery (flash-forward: in the ER, pointing at his leg)', cam: push(c1, c2, p2.hx - 0.2 * p2.r, p2.hy + 1.2 * p2.r, z2 * 0.97, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw278', o2]]), yaw: 0.4 }], fore: [layer(E2, 'blanket'), layer(E2, 'rails')] });
  // ---------- V3a "He wakes up late" (bed_teen_b): asleep, then eyes open (shocked) on 'wakes' ----------
  const BB = 'bed_teen_b', o3 = PS('lieBed', { ex: 'asleep' }), p3 = X.place(BB, 'lieHead', 'hero', 'pose', o3, 0.25, 1), z3 = X.headZ(p3, 400);
  X.shot(BB, c2, c3, { label: '3a he wakes up (in bed)', cam: push(c2, c3, p3.hx + 0.8 * p3.r, p3.hy + 0.5 * p3.r, z3 * 0.97, 1.05),
    people: [{ ...X.who('me', p3, [[c2 - 1, 'sw278', o3], [w(2, 'wakes') - 0.05, 'sw278', PS('lieBed', { ex: 'shocked' })]], { clipBelow: p3.hy + 0.95 * p3.r }), front: true }], fore: [layer(BB, 'blanket')] });
  // ---------- V3b "late for school" (bed_teen_b insert): the alarm clock ----------
  const zc = 1.25, tC = c3;
  X.shot(BB, c3, c4, { label: '3b insert: the alarm clock (late)', cam: push(c3, c4, 900, 1300, zc, 1.04), fore: [(g, a, b, t) => B.alarmClock(g, 900, 1300, 1.0, t - tC)] });
  // ---------- V3c "and jumps out of bed." (bed_door): he leaps up beside the bed (shocked) ----------
  const BD = 'bed_door', o4 = PS('shocked', { ex: 'shocked', at: 0.05 }), p4 = X.place(BD, 'momHead', 'hero', 'pose', o4, 0.25, -1), z4 = X.headZ(p4, 400);
  X.shot(BD, c4, c5, { label: '3c he jumps out of bed', cam: push(c4, c5, p4.hx, p4.hy + 1.5 * p4.r, z4 * 0.97, 1.05),
    people: [{ ...X.who('me', p4, [[c4 - 1, 'sw278', o4]], { clipBelow: pt(BD, 'footTop')[1] }), hideBelow: 'FB' }], fore: [layer(BD, 'foot')] });
  // ---------- V4a "The walk sign starts blinking," (street_b insert): the signal box, the orange hand blinks ----------
  const SB = 'street_b', sg = pt(SB, 'pedSig'), tS = c5;
  X.shot(SB, c5, c6, { label: '4a insert: the walk sign blinks', cam: push(c5, c6, sg[0] + 60, sg[1] + 330, 1.5, 1.05), fore: [(g, a, b, t) => B.blinkGlow(g, sg[0], sg[1], t - tS)] });
  // ---------- V4b "and he sprints." (street_c): he bolts across the crosswalk (tracked) ----------
  const SC = 'street_c', R5 = PS('run', { rate: 0.35 }), T5 = c6 - 0.3, p5 = slide(standOn(X, SC, 'walk', 'hero', 'pose', R5, 1), -580), z5 = X.headZ(p5, 340), hx5 = (t) => JX(p5, 'pose', R5, T5)(t)[0];
  X.shot(SC, c6, c7, { label: '4b he sprints across', cam: X.KC(c6, [[c6, hx5(c6) + 0.3 * p5.r, p5.hy + 1.9 * p5.r, z5 * 0.97], [c7, hx5(c7) + 0.3 * p5.r, p5.hy + 1.8 * p5.r, z5 * 1.04, (u) => u]]),
    people: [{ ...X.who('me', p5, [[T5, 'sw278', R5]]), yaw: 0.4 }] });
  // ---------- V5 [board] "Halfway across, it feels like someone kicked his leg." (the crosswalk from above; the burst at his back leg on 'kicked') ----------
  X.board(B.crossBoard, c7, c8, { label: '5 board: halfway across, a kick at his leg', bg: '#5A66C8', diagram: false, o: { hit: w(4, 'kicked') - c7, top: CAST.hero.top, hair: HE.hairCol, skin: SK }, cam: X.KC(c7, [[c7, 540, 960, 1.0], [c8, 540, 975, 1.05]], false) });
  // ---------- V6 "But nobody's there." (street_b curb): the jolt (shocked), then a shrug on 'nobody's there' ----------
  const o6 = PS('shocked', { ex: 'pain' }), p6 = standOn(X, SB, 'curb', 'hero', 'pose', PS('stand'), -1), z6 = X.headZ(p6, 370), tN = w(4, "nobody's") - 0.05;
  X.shot(SB, c8, c9, { label: "6 he jolts, then nobody's there (shrug)", cam: push(c8, c9, p6.hx - 0.3 * p6.r, p6.hy + 1.0 * p6.r, z6 * 0.97, 1.05),
    people: [{ ...X.who('me', p6, [[c8 - 1, 'sw278', o6], [tN, 'sw278', PS('shrug', { ex: 'worried', at: 0.1 })]]), yaw: 0.3 }] });
  // ---------- V7 [board] "His Achilles tendon, the thick cord above his heel, just snapped." (the cut-away; it snaps on 'snapped') ----------
  X.board(B.legBoard, c9, c10, { label: '7 board: the thick cord above the heel snaps', bg: '#E8742A', o: { snap: w(5, 'snapped') - c9, skin: SK }, cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 990, 1.05]], false) });
  // ---------- V8 (street_c) he drops to the street on 'snapped' ----------
  const o8 = PS('fall', { ex: 'pain', at: 0.05 }), p8 = standOn(X, SC, 'walk', 'hero', 'pose', PS('stand'), 1), z8 = X.headZ(p8, 380);
  X.shot(SC, c10, c11, { label: '8 he drops to the street', cam: push(c10, c11, p8.hx, p8.hy + 1.4 * p8.r, z8 * 0.97, 1.04),
    people: [{ ...X.who('me', p8, [[c10 - 1, 'sw278', PS('stand')], [c10 + 0.02, 'sw278', o8]]), yaw: 0.3 }] });
  // ---------- V9 "He can't push off his toes," (car_ps): in the passenger seat, grimacing ----------
  const CP = 'car_ps', q9 = sit(CP, carRider(X, CP, 'hero', 1, 'pose', PS('sitChair', { seated: 1, furn: false, ex: 'pain' }))), p9 = q9.p, z9 = X.headZ(p9, 360);
  X.shot(CP, c11, c12, { label: "9 he can't push off his toes (car, in pain)", cam: push(c11, c12, p9.hx, p9.hy + 1.3 * p9.r, z9 * 0.97, 1.05),
    people: [X.who('me', p9, [[c11 - 1, 'sw278', q9.o]])], fore: [layer(CP, 'console')] });
  // ---------- V10 "so his mom drives him to the clinic." (car_s): mom at the wheel, worried ----------
  const CS = 'car_s', qD = sit(CS, carDriver(X, CS, 'mom', 1, { steer: [[0, -0.3], [0.8, -0.62], [1.6, -0.2], [2.6, -0.5]], ex: 'worried' })), pD = qD.p, zD = X.headZ(pD, 390), gX = pt(CS, 'gripL')[0];
  X.shot(CS, c12, c13, { label: '10 his mom drives him to the clinic', cam: push(c12, c13, (pD.hx + gX) / 2, pD.hy + 1.25 * pD.r, zD * 0.97, 1.04),
    people: [X.who('mom', pD, [[c12 - 1, qD.act, qD.o]])], fore: [layer(CS, 'console')] });
  // ---------- V11 "The doctor" (clinic_d): he sits on the table pointing at his calf, the doctor leans in ----------
  const CD = 'clinic_d', o11 = PS('point', { seated: 1, furn: false, ex: 'pain' }), q11 = seated(CD, [pt(CD, 'patHip')[0] - 400, pt(CD, 'patHip')[1], ppm(CD, 'patHip')], 'hero', 'pose', o11, 1), p11 = q11.p, oD = PS('talk', { beats: [0.2, 0.7], ex: 'focus' }), pDo = X.place(CD, [1290, pt(CD, 'docHead')[1], ppm(CD, 'docHead')], 'doc', 'pose', oD, 0.25, -1), z11 = 0.64;
  X.shot(CD, c13, c14, { label: '11 the doctor looks at his leg (clinic)', cam: push(c13, c14, (p11.hx + pDo.hx) / 2, p11.hy + 1.6 * p11.r, z11, 1.03),
    people: [X.who('me', p11, [[c13 - 1, 'sw278', o11]]), X.who('doc', pDo, [[c13 - 1, 'sw278', oD]])], fore: [layer(CD, 'mid')] });
  // ---------- V12 [board] "squeezes his calf, and his foot doesn't move." (the blue-gloved hand; the ghost foot flexes, his stays limp) ----------
  X.board(B.squeezeBoard, c14, c15, { label: "12 board: the doctor squeezes his calf, the foot doesn't move", bg: '#4AA6C8', o: { sq: w(7, 'squeezes') - c14 + 0.05, skin: SK }, cam: X.KC(c14, [[c14, 540, 960, 1.0], [c15, 540, 975, 1.05]], false) });
  // ---------- V13 "He needs surgery, then a" (living_a): on the couch, the boot on the table, the crutches beside ----------
  const LA = 'living_a', o13 = PS('sitCouch', { seated: 1, furn: false, ex: 'worried' }), q13 = seated(LA, 'couchHip', 'hero', 'pose', o13, 1), p13 = q13.p, z13 = X.headZ(p13, 380), tb = pt(LA, 'tableTop'), bs = p13.r / 110 * 0.85, r13 = p13.r;
  // W6d: the crutches lean on the couch's LEFT ARM (tops on the arm, feet on the floor outside it); the boot rests on the coffee table
  const aX = p13.hx - 2.0 * r13, aY = p13.hy + 2.45 * r13, fl13 = p13.hy + 5.7 * r13;
  const bootT = (g, a, b, t) => B.boot(g, p13.hx + 1.25 * r13, tb[1] + 6, bs), crut = (g) => { B.crutchLine(g, aX + 0.15 * r13, aY, aX - 0.95 * r13, fl13, 0.2 * r13, '#E8A83A'); B.crutchLine(g, aX + 0.45 * r13, aY + 0.04 * r13, aX - 0.55 * r13, fl13 + 0.06 * r13, 0.2 * r13, '#F2C25A'); };
  X.shot(LA, c15, c16, { label: '13 on the couch: surgery, then a boot', cam: push(c15, c16, p13.hx - 0.4 * r13, p13.hy + 1.6 * r13, z13 * 0.95, 1.05),
    people: [X.who('me', p13, [[c15 - 1, 'sw278', o13]])], fore: [layer(LA, 'table'), bootT, crut] });
  // ---------- V14 "boot and crutches for months." (living_a insert): the boot on the coffee table, the crutches leaning on the couch arm ----------
  X.shot(LA, c16, c17, { label: '14 insert: the boot and crutches', cam: push(c16, c17, p13.hx - 0.4 * r13, p13.hy + 4.6 * r13, 1080 / (5.9 * r13), 1.05), fore: [layer(LA, 'table'), bootT, crut] });
  // ---------- V15 [board] "And the class he was rushing to" (the locker + the timetable, first period "?") ----------
  X.board(B.scheduleBoard, c17, c18, { label: '15 board: the class he was rushing to (?)', bg: '#F2A02A', diagram: false, cam: X.KC(c17, [[c17, 540, 960, 1.0], [c18, 540, 970, 1.04]], false) });
  // ---------- V16 "Gym." (field_a): THE PUNCHLINE, hero big on the sideline with the boot + crutches, a ball on the grass ----------
  const FD = 'field_a', o16 = PS('stand', { ex: 'worried' }), p16 = X.place(FD, 'fieldHead', 'hero', 'pose', o16, 0.25, 1), z16 = X.headZ(p16, 285), ft = pt(FD, 'fieldFeet'), bs16 = p16.r / 110, T16 = c18 - 1;
  // held crutches: pads in the armpits, each shaft runs through a hand (the hands grip them), tips on the grass; the boot is on his near foot
  const held = (g) => { const r = p16.r, S = X.jointAt(p16, 'sw278', 0, o16, 'S'), fy = ft[1];
    [['CB', -0.3, '#F2C25A'], ['CF', 0.3, '#E8A83A']].forEach(([nm, sx, col]) => { const Hn = X.jointAt(p16, 'sw278', 0, o16, nm), x0 = S[0] + sx * r, y0 = S[1] + 0.45 * r, k = (fy - y0) / max(0.5 * r, Hn[1] - y0), x1 = x0 + max(-1.6 * r, min(1.6 * r, (Hn[0] - x0) * k)); B.crutchLine(g, x0, y0, x1, fy, 0.2 * r, col, (Hn[1] - y0) / (fy - y0)); }); };
  const boot16 = (g) => { const A = X.jointAt(p16, 'sw278', 0, o16, 'AF'); B.boot(g, A[0] + 0.45 * p16.r, ft[1], bs16 * 0.95); };
  const gymCard = (g, a, b, t) => { const k = ss((t - (w(9, 'gym') - 0.25)) / 0.2), r = p16.r, cx = p16.hx - 1.95 * r, cy = p16.hy - 1.2 * r, W = 2.3 * r, H = 1.5 * r; if (k <= 0) return;
    g.save(); g.translate(cx, cy); g.rotate(-0.05); g.scale(k, k); g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.roundRect(-W / 2 + 6, -H / 2 + 8, W, H, 14); g.fill(); g.fillStyle = '#0E0E16'; g.beginPath(); g.roundRect(-W / 2 - 5, -H / 2 - 5, W + 10, H + 10, 18); g.fill(); g.fillStyle = '#FFD84A'; g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 14); g.fill();
    fitText(g, '1st class', 0, -0.3 * H, W * 0.86, H * 0.28, { col: '#2A1A10' }); fitText(g, 'GYM', 0, 0.2 * H, W * 0.86, H * 0.5, { col: '#E8283A', stroke: ['#2A1A10', 6] }); g.restore(); };
  X.shot(FD, c18, END, { label: '16 Gym. (hero big, boot + crutches held, 1st class: GYM card)', cam: push(c18, END, p16.hx + 0.9 * p16.r, (p16.hy + ft[1]) / 2, z16 * 0.97, 1.03),
    people: [X.who('me', p16, [[T16, 'sw278', o16]])], fore: [boot16, held, gymCard] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['street', 'surgery', 'late', 'jumps', 'walk', 'sprints', 'kicked', 'nobody', 'tendon', 'snapped', 'toes', 'mom', 'clinic', 'squeezes', "doesn't", 'move', 'boot', 'crutches', 'gym'], yAt: () => 1480 });
  X.sf(w(3, 'blinking'), 'ding', -14); X.sf(w(4, 'kicked') + 0.02, 'pop', -10); X.sf(w(5, 'snapped') + 0.01, 'thump', -9); X.sf(w(7, 'squeezes') + 0.1, 'pop', -14); X.sf(w(9, 'gym') - 0.02, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c18 }, beds: [[0, c1, 'room'], [c11, c14, 'room']] });
}
