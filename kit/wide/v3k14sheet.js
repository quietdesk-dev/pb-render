// kit/wide/v3l262k14.js (K14 12-22): THE FULL SHORT with the slim body (*_k13 clips, clips-k13 release k14-clips) in every shot + the K11 faults fixed: the class orbit is now two still
// camera places (one exact orbit frame each = no double writing), the class gag is split (jug at home, hand up in class), glass on the counter, the road runs past mom's window, blanket over his lap.
// kit/wide/v3l262k13.js (K13 12-22): v3l262i with the SLIM BODY clips (k8/k13body.py: *_k13) in V2 hospital, V4 couch, V10 class; those are painted by lib/hybridbody13.js (region maps).
// kit/wide/v3l262i.js (K12 12-22): v3l262h + FLAT CLOTHES + a smaller BODY (globalThis.K12_BODY, default 0.87; v3l262i1.js = 1, shirt only). HQ = the head's size on screen, back to the old video's.
// kit/wide/v3l262h.js (K11 12-21): v3l262 with HYBRID people (old cartoon head on a 3D clip body, kit/lib/hybrid.js). STEP 2 = all 18 shots + constant edit motion (drift, tilt, push, layers at different speeds, props pop in on the word).
// kit/wide/v3l262.js (W3k 12-18): s262 "What If You Barely Drank Any Water". From spec-skeleton.js (U1) + the proven patterns of v3l260 (er2 propped, er2_w staff,
// class_orb, class_b), v3l251 (car_p rider, car_d driver), v3l253 (bath_s lid, bath_m mirror), v3l256 (er2_c bed), v3l235 (kitchen_b seat).
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s262-SHOTLIST.md. Real look: hero = guyE look (s5 skin, black buzz, no beard), cobalt tee; mom = girlA
// (s5 skin + black hair = family); nurseA; docA; teacher = girlD (not family). Props are always on a surface or at a live hand joint (same t0 as the act).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, carDriver, carRider, carSeat, standOn, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { fitText } from '../lib/short.js';
import * as B from '../lib/boards262.js';
import { useClips } from '../lib/clips.js';
import { useHybrid } from '../lib/hybrid.js';
const ANG = ['kitchen2_i', 'er2_a', 'er2_w', 'living_a_day', 'field_a', 'bath_s', 'bed_teen_a', 'class_orb', 'car_p', 'car_d', 'car_s', 'er2_c', 'bath_m', 'class_b', 'class_a', 'hall_b'];
const X = await S0('s262-skipped-water-er', ANG);
const { sin, cos, max, min, PI, abs, atan2, hypot } = Math;
HTMLImageElement.prototype.decode = async () => {};
const K = (id) => id + '_k13', CL = ['dr_doc_exam_34_k13', 'dr_doc_treat_34_hi_k13', 'dr_doc_treat_34_k13', 'dr_hand_over_side_k13', 'dr_hold_up_front_k13', 'f_wave_front_k13', 'g_arms_up_front_k13', 'g_box_34_k13', 'g_box_front_k13', 'g_box_side_k13', 'g_carry_side_k13', 'g_catch_34_k13', 'g_clutch_chest_34_k13', 'g_clutch_stomach_34_k13', 'g_drink_34_k13', 'g_eat_34_k13', 'g_hands_head_front_k13', 'g_hold_face_front_k13', 'g_hold_hand_34_k13', 'g_hold_up_front_k13', 'g_lie_awake_34_p_bed_teen_b_k13', 'g_punch_big_side_k13', 'g_reach_34_k13', 'g_ride_34_cheek_k13', 'g_run_side_k13', 'g_sit_34_k13', 'g_sit_phone_34_k13', 'g_sit_up_bed_34_p_er_adult_a_k13', 'g_sit_up_bed_front_k13', 'g_walk_side_k13', 'm_drive_side_k13', 'm_hold_up_front_k13', 'm_point_34_k13'];
const C = await useClips(X, CL), BODY = 0.87, HQ = 0.87, HY = useHybrid(C, { flat: true, body: BODY });
CAST.hero = { ...REAL_CAST.guyE, beard: null, kind: 'tee', top: '#2F6FE8', pants: '#2A2E5A' };   // never change skin for a gag (red glow only)
CAST.mom = { ...REAL_CAST.girlA, skin: CAST.hero.skin, hairCol: CAST.hero.hairCol, kind: 'sweater', top: '#E84A8A', pants: '#4A3A6A' };
CAST.nurse = { ...REAL_CAST.nurseA };
CAST.doc = { ...REAL_CAST.docA };
CAST.teach = { ...REAL_CAST.girlD, kind: 'sweater', top: '#3EA86A', pants: '#34405A' };
const wav = (t) => 0.5 + 0.5 * sin(2 * PI * t / 0.9);   // the pain comes in waves (0.9 s)
// plain stances of the old rig: only used to find where a head belongs in a room (no old body is ever drawn here)
for (const [n, o0] of [['push262', { stand: 1 }], ['clutch262', { seated: 1 }], ['hold262', {}], ['chug262', { seated: 1 }], ['pant262', {}], ['wait262', { seated: 1, dangle: 1, swing: 0 }], ['stretch262', { seated: 1 }], ['stab262', { seated: 1 }], ['cup262', {}], ['slurp262', { seated: 1 }], ['teach262', {}]]) ACTIONS[n] = (t) => ACTIONS.calmWatch(t, o0);
ACTIONS.rest262 = (t) => ACTIONS.bedHead(t, { exAt: [[0, 'tired']] });
export default function spec() {
  // the camera on a hybrid head: px = the cartoon head's width on screen, at screen (sx, sy); the picture always slides LEFT (DR px) while it pushes in, so every shot moves into the next one the same way
  const DR = 46, hcam = (h, t0, t1, px, sx, sy, k = 1.09, HK = 1.55, dy = 0) => { const f = (t, q, dx, ddy) => { const [x, y, r] = h.headAt(t), z = max(px * HQ * q / (1.63 * HK / BODY * r), 0.67); return [x + (540 - sx - dx) / z, y - 0.45 * r + (960 - sy - ddy) / z, z]; }; return X.KC(t0, [[t0, ...f(t0 + 0.03, 1, DR, dy)], [t1, ...f(t1 - 0.03, k, -DR, -dy), (u) => 0.7 * u + 0.3 * ss(u)]]); };
  // parallax: the person slides a little over the room, the foreground slides more (world px, same direction as the camera drift)
  const par = (t0, t1, A) => (t) => [A * (0.5 - cl((t - t0) / (t1 - t0))) * 2, 0], fgx = (t0, t1, A) => ({ tf: (t) => ({ dx: A * (0.5 - cl((t - t0) / (t1 - t0))) * 2 }) }), PA = 12, FA = 34;
  const back = (u) => { const x = cl(u) - 1; return 1 + 2.4 * x * x * x + 1.4 * x * x; };   // pop in: overshoots, then settles
  const popAt = (t, at, len = 0.3) => t < at ? 0 : back((t - at) / len);
  // a hybrid person: the clip's head bone at plate (hx, hy) in the frame trim[0]; handAt / toW give world points
  const hyb = (ang, id, clip, pos, pp, t0, o = {}) => { const m = C.meta(clip), tr = o.trim || [0, m.n - 1], f0 = m.frames[tr[0]], fl = o.flip ? -1 : 1, k = o.k ?? 1, S = k * pp / m.pxPerM, og0 = f0.org || m.origin, SB = S * BODY;   // K12: a seated body (hip) keeps its seat point; the others (legs hidden) keep the head where it was
    const at = o.hip ? [pos[0], pos[1], pp] : [pos[0] - (f0.head[0] - og0[0]) * SB * fl, pos[1] - (f0.head[1] - og0[1]) * SB, pp], sp = o.speed ?? 1, lp = o.loop ?? m.loop, len = tr[1] - tr[0] + 1;
    const P = C.person(ang, { id, at, k, flip: !!o.flip, shadow: false, clipBelow: o.clipBelow, acts: [[t0, clip, { root: false, trim: tr, speed: sp, loop: lp, hold: o.hold || 0 }]] });
    const fr = (t) => { const g = max(0, Math.floor(max(0, t - t0 - (o.hold || 0)) * sp * m.fps + 1e-6)); return m.frames[tr[0] + (lp ? g % len : min(g, len - 1))]; };
    P.toW = (t, q) => { const og = fr(t).org || m.origin; return [at[0] + (q[0] - og[0]) * S * BODY * fl, at[1] + (q[1] - og[1]) * S * BODY]; }; P.handAt = (t, n = 'R') => P.toW(t, fr(t).hands[n]); P.S = S * BODY; P.pp = pp * k * BODY; return P; };
  const { w, L0 } = X, G = [['dr_doc_exam_34_k13', 'dr_doc_treat_34_hi_k13', 'dr_doc_treat_34_k13', 'dr_hand_over_side_k13', 'dr_hold_up_front_k13', 'f_wave_front_k13'], ['g_arms_up_front_k13', 'g_box_34_k13', 'g_box_front_k13', 'g_box_side_k13', 'g_carry_side_k13', 'g_catch_34_k13'], ['g_clutch_chest_34_k13', 'g_clutch_stomach_34_k13', 'g_drink_34_k13', 'g_eat_34_k13', 'g_hands_head_front_k13', 'g_hold_face_front_k13'], ['g_hold_hand_34_k13', 'g_hold_up_front_k13', 'g_punch_big_side_k13', 'g_reach_34_k13', 'g_ride_34_cheek_k13', 'g_run_side_k13'], ['g_sit_34_k13', 'g_sit_phone_34_k13', 'g_walk_side_k13', 'm_drive_side_k13', 'm_hold_up_front_k13', 'm_point_34_k13'], ['g_lie_awake_34_p_bed_teen_b_k13', 'g_sit_up_bed_34_p_er_adult_a_k13', 'g_sit_up_bed_front_k13']], A = 'living_a_day', dt = X.dur / G.length;
  const who = (c) => (c.startsWith('dr_') ? CAST.doc : c.startsWith('f_') ? CAST.teach : c.startsWith('m_drive') ? CAST.mom : c.startsWith('m_hold') ? CAST.nurse : c.startsWith('m_') ? CAST.teach : CAST.hero);
  G.forEach((L, i) => { const t0 = i * dt, t1 = (i + 1) * dt, bed = L[0].includes('bed'), pp = bed ? 330 : 470, cells = L.map((c, j) => bed ? [810, 700 + j * 640] : [450 + (j % 3) * 360, 700 + (j / 3 | 0) * 940]);
    const hs = L.map((c, j) => hyb(A, 'p' + j, c, cells[j], pp, t0, {}));
    X.shot(A, t0, t1, { label: 'sheet ' + i, cam: X.KC(t0, [[t0, 810, 1440, 1], [t1, 811, 1440, 1]]), people: [],
      fore: [(g) => { g.fillStyle = '#C5D6A0'; g.fillRect(-2000, -2000, 6000, 7000); }, ...hs.flatMap((h, j) => C.fore([HY.wrap(h, { C: who(L[j]), k: 1.55, face: () => ({ ex: 'calm', yaw: L[j].includes('side') ? 0.95 : L[j].includes('front') ? 0 : 0.55 }) })], [])), (g) => { g.fillStyle = '#111'; g.font = '700 20px Arial'; g.textAlign = 'center'; L.forEach((c, j) => g.fillText(c.replace('_k13', ''), cells[j][0], cells[j][1] - 175)); }] }); });
  for (const a of ANG) regPlate(a, () => {});
  return X.done({});
}
