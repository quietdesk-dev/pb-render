// kit/wide/v3l287.js (W6m 12-20, K2): s287 "What If You Wore a Hair Tie on Your Wrist". Poses ONLY from the K2/K3 pose kit, clean cuts (no pans, no orbits), no same pose back to back, no framing used twice. Models: v3l286.js, v3l274.js, v3l281.js.
// Shots (who: pose): 1 bed_teen_a hero handsOnHead (seated, hair up) | 2 er_adult_a hero lieBed (flash) | 3 class_a hero wave (seated) | 4 bath_h hero handsOnHead (shower) | 5a board band squeezes | 5b board germs |
//   6a bath_m hero thinking | 6b bath_s hero holdUp tie (seated on the lid) | 7 kitchen_c hero winceHand (seated, bump + golf ball) | 8 kitchen_b hero holdUp golf ball (seated) | 9 clinic_c hero sitChair + doc shrug |
//   10 er_adult_b doc talk | 11 board flush | 12 er_adult_b hero lieBed + nurse talk | 13 board nurse wrist | 14 er2_b hero point (sat up) + nurse holdUp tie (the punchline).
import { S0, ss, lerp, pt, ppm, layer, regPlate, clinicSeat, carSeat, standOn, ACTIONS, CAST, fitText } from '../lib/short.js';
import { REAL_CAST } from '../lib/real.js';
import { addProp } from '../lib/acts.js';
import * as B from '../lib/boards287.js';
import * as B2 from '../lib/boards274.js';
const ANG = ['bed_teen_a', 'er_adult_a', 'class_a', 'bath_h', 'bath_m', 'bath_s', 'bed_door', 'kitchen_b', 'clinic_c', 'er_adult_b'];
const X = await S0('s287-wore-a-hair-tie', ANG);
const { sin, cos, min, max, PI, abs, atan2 } = Math;
const HE = { ...REAL_CAST.girlB, hair: 'long', s: 0.9 };   // a TEEN girl (auburn hair, light skin, freckles): loose hair so "tie her hair back" makes sense
CAST.hero = { ...HE, kind: 'tee', top: '#3FA8E8', pants: '#2F3A5A' };
CAST.doc = { ...REAL_CAST.docB };
CAST.nurse = { ...REAL_CAST.nurseA, hair: 'bob', hairCol: '#3B2416' };   // looks different from the hero (skin, hair)
const SK = HE.skin;
// ---- held props (real size) ----
addProp('hairtie287', 3.4, 'd', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { B.tieDraw(g, 0, 0, 3.4, 0.42); } });
addProp('golf287', 1.9, 'd', { rot: -PI / 2, use: [0, 0], band: 0, draw(g) { B.golfBall(g, 0, 0, 3); } });
const PS = (pose, o = {}) => ({ pose, ...o });
// sw287: a kit pose with a small head sway (head only; the arms stay the kit's) + an optional calm mouth
ACTIONS.sw287 = (t, o = {}) => { const P = ACTIONS.pose(t, o); P.head += (o.sw ?? 0.2) * sin(t * 3.1); if (o.mouth != null) P.mouth = o.mouth; return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  const sit = (ang, q) => { (SE[ang] = SE[ang] || []).push(carSeat(X, q)); return q; };
  const push = (t0, t1, x, y, z, k = 1.06) => X.KC(t0, [[t0, x, y, z], [t1, x, y, z * k]]);
  const dpt = (ang, key, dx, dy = 0) => { const q = pt(ang, key); return [q[0] + dx, q[1] + dy, ppm(ang, key)]; };
  // a fore item: the pink hair tie around the wrist of a person (the forearm direction from the elbow)
  const ringAt = (p, act, o, t0, nm = 'WF', en = 'EF', a0 = 0) => (g, a, b, t) => { const W = X.jointAt(p, act, t - t0, o, nm), E = X.jointAt(p, act, t - t0, o, en), d = Math.hypot(W[0] - E[0], W[1] - E[1]) || 1, k = 0.2 * p.r / d;
    B.tieRing(g, W[0] + (E[0] - W[0]) * k, W[1] + (E[1] - W[1]) * k, atan2(W[1] - E[1], W[0] - E[0]), p.r, 1); };
  // ---- word times ----
  const c1 = w(1, 'and') - 0.05, c2 = L0(2), c3 = w(2, 'every') - 0.05, c4 = L0(3), c5 = w(3, 'and') - 0.05, c6 = L0(4), c7 = w(4, 'but') - 0.05, c8 = L0(5), c9 = w(5, 'big') - 0.05, c10 = L0(6), c11 = L0(7), c12 = w(7, 'cut') - 0.05, c13 = L0(8);
  const c14 = w(9, 'nurse') - 0.1, c15 = w(9, 'hair') - 0.05, tTight = w(3, 'tight'), tBump = w(4, 'bump'), tSwell = w(5, 'swells'), tGolf = w(5, 'golf'), tPull = w(9, 'pulls'), tFlush = w(7, 'clean') - c12;
  // ---------- V1 FRAME 0 "This girl wore a hair tie" (bed_teen_a): on the bed edge she puts her hair up, the hair tie on her wrist ----------
  const BA = 'bed_teen_a', o1 = PS('handsOnHead', { seated: 1, furn: false, at: 0.05, ex: 'happy', mouth: 0.1, sw: 0 }), q1 = seated(BA, X.proj(BA, [-0.3, 0.54, -1.08]), 'hero', 'sw287', o1, 1), p1 = q1.p, z1 = X.headZ(p1, 400);
  X.shot(BA, 0, c1, { label: '1 she puts her hair up, the hair tie on her wrist (frame 0)', cam: push(0, c1, p1.hx + 0.2 * p1.r, p1.hy + 1.3 * p1.r, z1 * 0.97, 1.06),
    people: [X.who('me', p1, [[-1, 'sw287', q1.o]])], fore: [ringAt(p1, 'sw287', q1.o, -1)] });
  // ---------- V2 "and needed surgery." (er_adult_a flash-forward): in the ER bed, in pain ----------
  const EA = 'er_adult_a', o2 = PS('lieBed', { ex: 'pain' }), p2 = X.place(EA, 'head', 'hero', 'sw287', o2, 0.25, 1), z2 = X.headZ(p2, 400);
  X.shot(EA, c1, c2, { label: '2 needed surgery (flash-forward: in the ER bed)', cam: push(c1, c2, p2.hx + 0.5 * p2.r, p2.hy + 0.5 * p2.r, z2 * 0.98, 1.05),
    people: [{ ...X.who('me', p2, [[c1 - 1, 'sw287', o2]], { clipBelow: p2.hy + 0.95 * p2.r }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- V3 "She keeps one on her wrist all day," (class_a): she points at the board in class, the hair tie on her wrist ----------
  const CA = 'class_a', o3 = PS('point', { seated: 1, furn: false, at: 0.1, ex: 'happy' }), q3 = seated(CA, 'hip', 'hero', 'sw287', o3, 1), p3 = q3.p, z3 = X.headZ(p3, 400);
  X.shot(CA, c2, c3, { label: '3 she keeps one on her wrist all day (points at the board in class)', cam: push(c2, c3, p3.hx + 0.3 * p3.r, p3.hy + 1.5 * p3.r, z3 * 0.97, 1.05),
    people: [{ ...X.who('me', p3, [[c2 - 1, 'sw287', q3.o]], { clipBelow: 2112 }), hideBelow: 'FB' }], fore: [layer(CA, 'mid'), ringAt(p3, 'sw287', q3.o, c2 - 1)] });
  // ---------- V4 "every day, even in the shower." (bath_h): shoulders up in the spray, hands on her head washing her hair ----------
  const BH = 'bath_h', o4 = PS('handsOnHead', { at: 0.1, ex: 'happy', mouth: 0.15, sw: 0 }), p4 = standOn(X, BH, 'sh', 'hero', 'sw287', o4, 1), z4 = X.headZ(p4, 430), sh4 = pt(BH, 'showerhead');
  X.shot(BH, c3, c4, { label: '4 even in the shower (shoulders up, hands on her head, the tie on her wrist)', cam: push(c3, c4, p4.hx, p4.hy + 0.9 * p4.r, z4 * 0.98, 1.06),
    people: [{ ...X.who('me', p4, [[c3 - 1, 'sw287', o4]], { clipBelow: p4.hy + 2.6 * p4.r }), hideBelow: 'FB' }],
    fore: [(g, tl, v, t) => B2.spray(g, sh4[0], sh4[1] + 20, p4.hy - 0.95 * p4.r, 2.4 * p4.r, t, 0.55), layer(BH, 'glass'), ringAt(p4, 'sw287', o4, c3 - 1)] });
  // ---------- V5 "It squeezes tight, and germs get trapped under it." [board]: the band squeezes the wrist, then the cut-away: germs crawl under the band and down the hair roots ----------
  X.board(B.wristBoard, c4, c6, { label: '5 board: the hair tie squeezes the wrist, then germs crawl under it into the hair roots', bg: '#7A2A6A', diagram: false, o: { skin: SK, swap: w(3, 'and') - c4 - 0.05 }, cam: X.KC(c4, [[c4, 540, 960, 1.0], [c6, 540, 975, 1.05]], false) });
  // ---------- V6a "A tiny bump shows up," (bath_m): at the mirror she looks at her wrist, thinking ----------
  const BM = 'bath_m', o6 = PS('shrug', { at: 0.2, hold: 3, ex: 'curious' }), p6 = standOn(X, BM, 'mir', 'hero', 'sw287', o6, 1), z6 = X.headZ(p6, 420);
  const bumpS = (g, a, b, t) => { const W = X.jointAt(p6, 'sw287', t - (c6 - 1), o6, 'WF'); B.bump(g, W[0], W[1], 0.3 * p6.r, ss((t - tBump + 0.1) / 0.3), SK); };
  X.shot(BM, c6, c7, { label: '6a a tiny bump shows up (at the mirror, shrugs at it)', cam: push(c6, c7, p6.hx, p6.hy + 1.15 * p6.r, z6 * 0.97, 1.05),
    people: [X.who('me', p6, [[c6 - 1, 'sw287', o6]])], fore: [layer(BM, 'vanity'), bumpS] });
  // ---------- V6b "but she just moves the hair tie." (bath_s): sitting on the closed lid she holds the hair tie up ----------
  const BS = 'bath_s', o7 = PS('holdUp', { prop: 'hairtie287', seated: 1, furn: false, at: 0.1, ex: 'neutral' }), q7 = seated(BS, 'loHip', 'hero', 'sw287', o7, -1), p7 = q7.p, z7 = X.headZ(p7, 400);
  X.shot(BS, c7, c8, { label: '6b but she just moves the hair tie (sits on the lid, holds it up)', cam: push(c7, c8, p7.hx - 0.3 * p7.r, p7.hy + 1.2 * p7.r, z7 * 0.97, 1.05),
    people: [{ ...X.who('me', p7, [[c7 - 1, 'sw287', q7.o]]), yaw: 0.3 }] });
  // ---------- V7 "In a few days, the bump swells" (bed_door): standing at the foot of her bed she holds up her wrist, a bump grows on it ----------
  const BD = 'bed_door', ftD = pt(BD, 'footTop')[1], o8 = PS('winceHand', { at: 0.2, ex: 'worried' }), p8 = X.place(BD, 'momHead', 'hero', 'sw287', o8, 0.25, 1), z8 = X.headZ(p8, 430);
  const bumpFx = (g, a, b, t) => { const W = X.jointAt(p8, 'sw287', t - (c8 - 1), o8, 'WF'); B.bump(g, W[0], W[1], 0.42 * p8.r, ss((t - tSwell) / 1.2), SK); };
  X.shot(BD, c8, c9, { label: '7 in a few days the bump swells (she holds up her wrist, a bump grows on it)', cam: push(c8, c9, p8.hx + 0.5 * p8.r, p8.hy + 1.3 * p8.r, z8 * 0.97, 1.05),
    people: [X.who('me', p8, [[c8 - 1, 'sw287', o8]], { clipBelow: ftD + 2 })], fore: [layer(BD, 'foot'), bumpFx] });
  // ---------- V8 "as big as a golf ball." (kitchen_b): she holds a golf ball up, shocked ----------
  const KB = 'kitchen_b', o9 = PS('holdUp', { prop: 'golf287', seated: 1, furn: false, at: 0.05, ex: 'shocked' }), q9 = seated(KB, 'seatHip', 'hero', 'sw287', o9, 1), p9 = q9.p, z9 = X.headZ(p9, 420);
  // W6n 12-20: the zoom ring sits BESIDE the wrist (away from the head, never over the face): pushed down until it clears the head circle
  const zoomGolf = (g, a, b, t) => { const k = ss((t - (tGolf - 0.1)) / 0.25); if (k <= 0) return; const H = X.jointAt(p9, 'sw287', t - (c9 - 1), q9.o, 'CF'), r = 0.8 * p9.r, dir = H[0] >= p9.hx ? 1 : -1;
    let cx = H[0] + dir * 1.05 * p9.r, cy = H[1] + 0.5 * p9.r; for (let i = 0; i < 40 && Math.hypot(cx - p9.hx, cy - p9.hy) < 1.35 * p9.r + r * 1.05; i++) cy += 0.1 * p9.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = '#120E18'; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill(); B.golfBall(g, 0, 0, r * 0.66); g.restore(); };
  X.shot(KB, c9, c10, { label: '8 as big as a golf ball (she holds one up, shocked)', cam: push(c9, c10, p9.hx + 0.3 * p9.r, p9.hy + 1.4 * p9.r, z9 * 0.97, 1.06),
    people: [X.who('me', p9, [[c9 - 1, 'sw287', q9.o]])], fore: [layer(KB, 'mid'), zoomGolf] });
  // ---------- V9 "Medicine doesn't help," (clinic_c): the doctor shrugs, she sits on the exam table with a big bump on her wrist ----------
  const KL = 'clinic_c', o10 = PS('winceHand', { seated: 1, furn: false, at: 0.1, ex: 'worried' }), o10d = PS('shrug', { seated: 1, furn: false, at: 0.4, hold: 1.6, ex: 'flat' }), q10 = seated(KL, 'patHip', 'hero', 'sw287', o10, 1), q10d = seated(KL, 'docHip', 'doc', 'sw287', o10d, -1), pP = q10.p, pDc = q10d.p;
  const z10 = min(X.headZ(pP, 300), 1080 / (abs(pDc.hx - pP.hx) + 4.6 * pP.r)), cx10 = (pP.hx - pP.r + pDc.hx + pDc.r) / 2, cy10 = (pP.hy + pDc.hy) / 2 + 1.0 * pP.r;
  const bump10 = (g, a, b, t) => { const W = X.jointAt(pP, 'sw287', t - (c10 - 1), q10.o, 'WF'); B.bump(g, W[0], W[1], 0.34 * pP.r, 1, SK); };
  X.shot(KL, c10, c11, { label: "9 medicine doesn't help (the doctor shrugs; the bump keeps growing)", cam: X.KC(c10, [[c10, cx10, cy10, z10 * 0.97], [c11, cx10, cy10, z10 * 1.04]]),
    people: [{ ...X.who('me', pP, [[c10 - 1, 'sw287', q10.o]]), yaw: 0.5 }, { ...X.who('doc', pDc, [[c10 - 1, 'sw287', q10d.o]]), yaw: 0.5 }], fore: [bump10] });
  // ---------- V10 "Surgeons have to" (er_adult_b): the surgeon talks, beside the bed ----------
  const EB = 'er_adult_b', o11 = PS('talk', { beats: [0.15, 0.7], ex: 'neutral' }), pD11 = X.place(EB, 'doc', 'doc', 'sw287', o11, 0.25, 1), z11 = X.headZ(pD11, 420);
  X.shot(EB, c11, c12, { label: '10 surgeons have to (the surgeon talks)', cam: push(c11, c12, pD11.hx + 0.2 * pD11.r, pD11.hy + 1.2 * pD11.r, z11 * 0.97, 1.05),
    people: [X.who('doc', pD11, [[c11 - 1, 'sw287', o11]], { clipBelow: pt(EB, 'bedEdge')[1] })], fore: [layer(EB, 'mid')] });
  // ---------- V11 "cut it open and clean all the infection out." [board]: the pocket is flushed out, a clean bandage goes on ----------
  X.board(B.cleanBoard, c12, c13, { label: '11 board: the pocket of germs is flushed out, a bandage goes on', bg: '#1E4A8A', diagram: false, o: { skin: SK, flush: tFlush }, cam: X.KC(c12, [[c12, 540, 960, 1.0], [c13, 540, 975, 1.05]], false) });
  // ---------- V12 "Waking up, she asks the nurse to tie her hair back." (er_adult_b): she lies in bed, the nurse beside the bed talks ----------
  const o12 = PS('lieBed', { ex: 'worried' }), o12n = PS('talk', { beats: [0.4, 1.3, 2.2], ex: 'happy' }), p12 = X.place(EB, 'head', 'hero', 'sw287', o12, 0.25, 1), pN12 = X.place(EB, dpt(EB, 'doc', 420), 'nurse', 'sw287', o12n, 0.25, 1);
  const z12 = min(X.headZ(pN12, 330), 1080 / (abs(p12.hx - pN12.hx) + 3 * pN12.r)), cx12 = (p12.hx + pN12.hx) / 2, cy12 = (p12.hy + pN12.hy) / 2 + 0.6 * pN12.r;
  X.shot(EB, c13, c14, { label: '12 she asks the nurse to tie her hair back (in bed, the nurse beside the bed)', cam: push(c13, c14, cx12, cy12, z12 * 0.98, 1.04),
    people: [X.who('nurse', pN12, [[c13 - 1, 'sw287', o12n]], { clipBelow: pt(EB, 'bedEdge')[1] }), { ...X.who('me', p12, [[c13 - 1, 'sw287', o12]], { clipBelow: p12.hy + p12.r * 0.95 }), front: true }], fore: [layer(EB, 'mid')] });
  // ---------- V13 "The nurse pulls" [board]: close-up, the hair tie is pinched off the nurse's wrist ----------
  X.board(B.nurseWrist, c14, c15, { label: "13 board insert: the nurse's wrist, the hair tie is pulled off", bg: '#1F6A6A', diagram: false, o: { skin: CAST.nurse.skin, sleeve: CAST.nurse.top }, cam: X.KC(c14, [[c14, 540, 960, 1.0], [c15, 540, 975, 1.04]], false) });
  // ---------- V14 "a hair tie off her own wrist." (clinic_c, NEW framing) THE PUNCHLINE (W6n): she sits up on the hospital bed (the exam table), shocked, big, pointing; the nurse stands close and holds the hair tie up ----------
  const o14 = PS('point', { seated: 1, furn: false, at: 0.1, ex: 'shocked', mouth: 0.4 }), o14n = PS('holdUp', { prop: 'hairtie287', at: 0.1, ex: 'happy' }), q14 = seated(KL, 'patHip', 'hero', 'sw287', o14, 1), p14 = q14.p, pN14 = X.place(KL, [pt(KL, 'docHead')[0] - 250, pt(KL, 'docHead')[1] - 800, ppm(KL, 'patHead')], 'nurse', 'sw287', o14n, 0.25, 1);
  const z14 = min(X.headZ(p14, 290), 1080 / (abs(p14.hx - pN14.hx) + 3.4 * pN14.r)), cx14 = (p14.hx + pN14.hx) / 2 + 0.2 * p14.r, cy14 = max(960 / z14, (p14.hy + pN14.hy) / 2 + 0.5 * pN14.r);
  // the zoom ring (the tie big) sits beside the nurse's hand, clear of BOTH faces, inside the frame
  const zoomTie = (g, a, b, t) => { const k = ss((t - (c15 - 0.1)) / 0.25); if (k <= 0) return; const H = X.jointAt(pN14, 'sw287', t - (c15 - 1), o14n, 'CF'), r = 0.95 * pN14.r, rt = cx14 + 540 / z14 - r - 30;
    let cx = min(H[0] + 1.3 * pN14.r, rt), cy = H[1] + 0.9 * pN14.r; const far = () => Math.hypot(cx - pN14.hx, cy - pN14.hy) > 1.2 * pN14.r + r * 1.05 && Math.hypot(cx - p14.hx, cy - p14.hy) > 1.2 * p14.r + r * 1.05; for (let i = 0; i < 40 && !far(); i++) cy += 0.1 * pN14.r;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = '#120E18'; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.93, 0, 7); g.fillStyle = '#FFF4D6'; g.fill(); B.tieDraw(g, 0, 0, r * 0.62, 0.4); g.restore(); };
  X.shot(KL, c15, END, { label: '14 the punchline: she sits up on the hospital bed, shocked and big; the nurse beside her holds up the hair tie off her own wrist', cam: push(c15, END, cx14, cy14, z14 * 0.98, 1.05),
    people: [{ ...X.who('nurse', pN14, [[c15 - 1, 'sw287', o14n]]), yaw: -0.3 }, { ...X.who('me', p14, [[c15 - 1, 'sw287', q14.o]]), yaw: 0.3 }], fore: [zoomTie] });
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  X.caps({ em: ['hair', 'tie', 'surgery', 'wrist', 'shower', 'squeezes', 'germs', 'trapped', 'bump', 'golf', 'ball', 'medicine', 'surgeons', 'cut', 'infection', 'nurse', 'own'], yAt: () => 1480 });
  X.sf(tTight + 0.02, 'tick', -12); X.sf(tBump + 0.02, 'pop', -12); X.sf(tGolf + 0.02, 'thump', -12); X.sf(tPull + 0.1, 'pop', -12); X.sf(w(9, 'own') - 0.05, 'boing', -12);
  return X.done({ music: { t0: 0, t1: c14 }, beds: [[c6, c11, 'room'], [c11, END, 'ward']] });
}
