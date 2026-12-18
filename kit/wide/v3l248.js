// kit/wide/v3l248.js (W2t 12-18): s248 "What If You Scrolled in Bed in the Dark". From spec-skeleton.js (U1) + the v3l236 (bed_teen_b / bed_adult_a seats) + v3l246 patterns.
// Shot list: Videos\Powerbound\shorts-v3\READY-1218\s248-SHOTLIST.md. Real look: hero guyA (mustard tee); Mom girlE + Dad guyD in the hero's skin + black hair (family ruling).
// In bed: bed.js draws the body (shoulders, arms on the blanket); the phone + scrolling thumb are 2D at the bed.js hands. One eye shut = P.shutEye + P.noBead (real.js opt-in, W2t).
// Place budget: bed_teen ~34% (cap 35), bed_adult ~22, living ~12, kitchen ~8, boards ~25. No board in 0-3 s. Nothing over a face (no hand over the eye: the blind side = a black half of the picture).
import { S0, ss, cl, lerp, glow, pt, ppm, layer, regPlate, clinicSeat, standOn, fitText, ACTIONS, CAST, INK } from '../lib/short.js';
import { REAL_CAST, SKIN, HAIRC } from '../lib/real.js';
import { reach, shoulderOf } from './people.js';
import * as B from '../lib/boards248.js';
const ANG = ['bed_teen_b', 'living_b', 'kitchen_d_night', 'bed_teen_b_dark', 'bed_teen_a_dark', 'living_w', 'bed_adult_a_dark', 'bed_adult_a', 'bed_adult_s'];
const X = await S0('s248-scrolled-in-bed-blind', ANG);
const { sin, cos, max, min, PI, abs } = Math;
CAST.hero = { ...REAL_CAST.guyA, kind: 'tee', top: '#F2B233', pants: '#2F4C82' };   // never change skin for a gag
CAST.mom = { ...REAL_CAST.girlE, kind: 'sweater', top: '#9A4AC8', pants: '#2A2E3A' };
CAST.dad = { ...REAL_CAST.guyD, skin: SKIN.s6, hairCol: HAIRC.black, beardCol: HAIRC.black, brow: HAIRC.black, kind: 'shirt', top: '#2E9E6A', pants: '#3D4250' };
// ---- acts ----
// lie248 {tilt, shut, ex}: lying in bed on his side (the head tipped into the pillow), eyes on the phone; shut = the pillow-side eye squashed shut
ACTIONS.lie248 = (t, o = {}) => { const P = ACTIONS.bedHead(t, { ex: o.ex || 'calm', lookAt: [[0, 0]] }); P.ex = o.ex || 'calm'; P.head = (o.tilt ?? 0.25) + 0.1 * sin(t * 3.6) + 0.04 * sin(t * 7.1); P.mouth = 0.08 + 0.14 * max(0, sin(t * 5));
  if (o.shut) { P.shutEye = 0; P.noBead = 1; } return P; };
// grope248: standing in the dark, both arms out low in front (from the shoulders, under the face), feeling the air, scared
ACTIONS.grope248 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P);
  reach(P, 'F', [S[0] + 52 + 6 * sin(t * 3), S[1] + 34 + 4 * sin(t * 2.2)], 1.2); reach(P, 'B', [S[0] + 40 + 5 * sin(t * 3 + 1.4), S[1] + 38], 1.2); P.hF = P.hB = 'open';
  P.ex = 'scared'; P.mouth = 0.35 + 0.1 * sin(t * 6); P.head = 0.13 * sin(t * 3); P.lean += 0.06 + 0.08 * sin(t * 2.2); return P; };
// sit248 {ex, happyAt}: sitting on a bed edge, hands on the knees, blinking hard, looking left-right
ACTIONS.sit248 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P), b = ((t * 1.25 + 0.3) % 1) < 0.13;
  reach(P, 'F', [S[0] + 30, S[1] + 66], 0.3); reach(P, 'B', [S[0] + 20, S[1] + 68], 0.3);
  P.ex = b ? 'asleep' : o.happyAt != null && t > o.happyAt ? 'happy' : (o.ex || 'scared'); P.head = 0.16 * sin(t * 2.8); P.lean += 0.04 + 0.06 * sin(t * 2); P.mouth = 0.2 + 0.1 * sin(t * 5); return P; };
// run248: a panicked run (the rig run cycle, slower)
ACTIONS.run248 = (t, o = {}) => { const P = ACTIONS.run(t, { rate: o.rate ?? 0.6, ex: 'scared' }); P.mouth = 0.4; return P; };
// bump248 {at}: stumbling forward (arms out low) ... at 'at' his head + front shoulder thump into the door edge, he bounces back, pain
ACTIONS.bump248 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, {}), S = shoulderOf(P), at = o.at ?? 0.9, k = ss((t - at) / 0.14), d = t > at ? Math.exp(-(t - at) * 5) : 0;
  P.lean += 0.16 * ss(t / at) * (1 - k) + (0.02 - 0.06 * d * cos((t - at) * 18)) * k; P.head += (t < at ? 0.05 : 0.14 * d);
  reach(P, 'F', [S[0] + 50, S[1] + 34], 1.2); reach(P, 'B', [S[0] + 36, S[1] + 40], 1.2); P.hF = P.hB = 'open';
  if (t > at + 0.5) { P.lean += 0.05 * sin((t - at) * 3.2); P.head += 0.1 * sin((t - at) * 3.8); } P.ex = t < at ? 'scared' : 'pain'; P.mouth = t < at ? 0.3 : 0.55; return P; };
// par248 {ex, ph}: a parent sitting on the bed edge, staring at him
ACTIONS.par248 = (t, o = {}) => { const P = ACTIONS.calmWatch(t, { seated: 1 }), S = shoulderOf(P);
  reach(P, 'F', [S[0] + 30, S[1] + 66], 0.3); reach(P, 'B', [S[0] + 20, S[1] + 68], 0.3);
  P.ex = o.ex || 'worried'; P.head = 0.11 * sin(t * 2.6 + (o.ph || 0)); P.lean += 0.05 + 0.06 * sin(t * 2 + (o.ph || 0)); P.mouth = (o.mouth ?? 0.15) + 0.1 * max(0, sin(t * 4 + (o.ph || 0))); return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur, SE = {};
  const seated = (ang, key, who, act, o = {}, f = 1) => { const oo = { seated: 1, ...o }, p = X.place(ang, key, who, act, oo, 0.25, f, { by: 'hip' }), q = { p, act, o: oo }; (SE[ang] = SE[ang] || []).push(clinicSeat(X, q)); return q; };
  // stand on a 3D floor spot (rig-scale rooms): head guess at 0.89 m, then the ankle lands on the floor (like standOn)
  const standAt = (ang, xz, who, act, o, f) => { const p = X.place(ang, [xz[0], 0.89, xz[1]], who, act, o, 0.25, f), a = X.jointAt(p, act, 0, o, 'AB'), fl = X.proj(ang, [xz[0], 0.006, xz[1]]), dy = fl[1] - a[1] - 0.12 * p.r;
    p.y += dy; p.hy += dy; p.chest = [p.chest[0], p.chest[1] + dy]; p.belly = [p.belly[0], p.belly[1] + dy]; return p; };
  const lieShot = (ang, t0, t1, o, label, zk = 410, push = 1.04) => { const p = X.place(ang, 'lieHead', 'hero', 'lie248', o, 0.25, 1), z = X.headZ(p, zk);
    X.shot(ang, t0, t1, { label, cam: X.KC(t0, [[t0, p.hx + 0.55 * p.r, p.hy + 1.25 * p.r, z * 0.97], [t1, p.hx + 0.5 * p.r, p.hy + 1.2 * p.r, z * push]]),
      people: [{ ...X.who('me', p, [[t0 - 1, 'lie248', o]], { clipBelow: p.hy + 0.95 * p.r }), front: true }], fore: [layer(ang, 'blanket'), (g, tl, v, t) => B.bedPhone(g, p.hx, p.hy, p.r, t, 1)] });
    X.key(t0, t1, 'phone', () => { const x = p.hx + 0.34 * p.r, y = p.hy + 1.98 * p.r; return [x - 0.4 * p.r, y - 0.55 * p.r, x + 0.4 * p.r, y + 0.55 * p.r]; }); return p; };
  // ---- word times (exact cloud words) ----
  const c1 = w(1, 'and') - 0.05, c2 = w(1, 'why') - 0.05, c3 = w(2, 'on') - 0.05, c4 = w(3, 'One') - 0.05, c5 = w(3, 'screen') - 0.05, c6 = w(4, 'down') - 0.05;
  const c7 = w(4, 'nothing') + 0.75, c8 = w(5, 'to') - 0.05, c9 = w(6, 'That') - 0.05, c10 = w(6, 'see') - 0.05, c11 = w(7, 'Minutes') - 0.05, c12 = w(7, 'slowly') - 0.05;
  const c13 = w(8, 'The') - 0.05, tGag = w(8, 'In') - 0.05;
  // ---------- V1 FRAME 0 (bed_teen_b, lamp lit): lying in bed, scrolling the glowing phone ----------
  lieShot('bed_teen_b', 0, c1, { tilt: 0.22, ex: 'calm' }, '1 he scrolls in bed (frame 0)');
  // ---------- V2 flash-forward "and his eye went blind. Here's why." (living_b, behind the couch): arms out in the dark; the left half goes black on 'blind' ----------
  const LB = 'living_b', o2 = {}, p2 = standOn(X, LB, 'behind', 'hero', 'grope248', o2, -1), z2 = X.headZ(p2, 420), tB = w(1, 'blind') - 0.05;
  X.whip(c1, { dx: 150 });
  X.shot(LB, c1, c2, { label: '2 his eye went blind (arms out in the dark, half the view black)', cam: X.KC(c1, [[c1, p2.hx - 0.7 * p2.r, p2.hy + 0.9 * p2.r, z2 * 0.97], [c2, p2.hx - 0.7 * p2.r, p2.hy + 0.9 * p2.r, z2 * 1.04]]),
    people: [X.who('me', p2, [[c1, 'grope248', o2]])], fore: [layer(LB, 'couch'), (g, tl, v, t) => { B.blind(g, p2.hx - 1.45 * p2.r, 0.95 * ss((t - tB) / 0.3), 0.8 * p2.r); }] });
  // ---------- V3 "At two in the morning, he's lying" (kitchen_d_night): the microwave clock flips 1:59 -> 2:00 in the dark house ----------
  const KD = 'kitchen_d_night', mc = pt(KD, 'mwClock'), mw = 0.1 * ppm(KD, 'mwClock');
  X.whip(c2, { dx: -150 });
  X.shot(KD, c2, c3, { label: '3 two in the morning (the microwave clock)', cam: X.KC(c2, [[c2, mc[0] - 60, mc[1] + 120, 1.15], [c3, mc[0] - 60, mc[1] + 110, 1.26]]), people: [],
    fore: [(g, tl, v, t) => B.mwClock(g, mc[0], mc[1], mw, t - c2, w(2, 'two') - c2)] });
  X.key(c2, c3, 'clock', () => [mc[0] - 0.6 * mw, mc[1] - 0.3 * mw, mc[0] + 0.6 * mw, mc[1] + 0.3 * mw]);
  // ---------- V4 "on his side, scrolling in the dark." (bed_teen_b_dark): on his side, the pillow-side eye shut, the phone lit ----------
  X.whip(c3, { dx: 150 });
  lieShot('bed_teen_b_dark', c3, c4, { tilt: 0.3, shut: 1, ex: 'calm' }, '4 on his side, scrolling in the dark (one eye in the pillow)', 430);
  // ---------- V5 [board] "One eye is in the pillow. The other is on the bright" ----------
  X.whip(c4, { zoom: 0.16 });
  X.board(B.pillowBoard, c4, c5, { label: '5 board: one eye in the pillow, one on the screen', bg: '#241A5A', cam: X.KC(c4, [[c4, 540, 960, 1.0], [c5, 540, 990, 1.07]], false) });
  // ---------- V6 insert "screen. When he finally puts the phone down," (bed_teen_b_dark, the nightstand): his hand lays the bright phone face-down ----------
  const BD = 'bed_teen_b_dark', P6 = { x0: 860, y0: 1930, x1: 930, y1: 2300, s: 260, downAt: w(4, 'puts') - c5 };
  X.whip(c5, { dx: -150 });
  X.shot(BD, c5, c6, { label: '6 he puts the phone down (face-down on the nightstand)', cam: X.KC(c5, [[c5, 900, 2140, 1.5], [c6, 905, 2170, 1.6]]), people: [], fore: [(g, tl, v, t) => B.handPhone(g, t - c5, P6)] });
  // ---------- V7 "one eye sees nothing." (bed_teen_a_dark): he sits up on the bed edge, blinking hard; the left half of the picture is black ----------
  const TA = 'bed_teen_a_dark', seatA = (a) => X.proj(a, [-0.3, 0.54, -1.08]), o7 = { ex: 'scared' }, q7 = seated(TA, seatA(TA), 'hero', 'sit248', o7, -1), p7 = q7.p, z7 = X.headZ(p7, 430), tOne = w(4, 'one') - 0.05;
  X.shot(TA, c6, c7, { label: '7 one eye sees nothing (half the view black)', cam: X.KC(c6, [[c6, p7.hx - 0.9 * p7.r, p7.hy + 0.85 * p7.r, z7 * 0.97], [c7, p7.hx - 0.9 * p7.r, p7.hy + 0.8 * p7.r, z7 * 1.04]]),
    people: [X.who('me', p7, [[c6, 'sit248', o7]], { clipBelow: p7.hy + 3.6 * p7.r })], fore: [layer(TA, 'mid'), (g, tl, v, t) => B.blind(g, p7.hx - 1.3 * p7.r, 0.92 * ss((t - tOne) / 0.35), 0.8 * p7.r)] });
  // ---------- V8 "He panics and runs" (living_w, a wide <= 1.5 s): he runs across the dark living room ----------
  const LW = 'living_w', o8 = { rate: 0.35 }, p8 = standOn(X, LW, 'floor', 'hero', 'run248', o8, 1), z8 = X.headZ(p8, 220);
  X.whip(c7, { dx: 150 });
  X.shot(LW, c7, c8, { label: '8 he panics and runs', cam: X.KC(c7, [[c7, p8.hx + 1.6 * p8.r, p8.hy + 2.7 * p8.r, z8], [c8, p8.hx + 2.4 * p8.r, p8.hy + 2.7 * p8.r, z8 * 1.03]]),
    people: [X.who('me', p8, [[c7, 'run248', o8]])], fore: [] });
  // ---------- V9 "to his parents' room, bumping into the door." (bed_adult_a_dark): he stumbles in, his head + shoulder thump the door edge ----------
  const BAD = 'bed_adult_a_dark', o9 = { at: w(5, 'bumping') - c8 + 0.05 }, f9 = -1, p9 = standAt(BAD, [-0.05, -0.9], 'hero', 'bump248', o9, f9), z9 = X.headZ(p9, 430);
  const hHit = X.jointAt(p9, 'bump248', o9.at + 0.02, o9, 'Hd'), dEdge = hHit[0] + f9 * 0.72 * p9.r, cx9 = p9.hx + f9 * 0.3 * p9.r;
  X.whip(c8, { dx: -150 });
  X.shot(BAD, c8, c9, { label: "9 to his parents' room, bumping into the door", cam: X.KC(c8, [[c8, cx9, p9.hy + 0.25 * p9.r, z9 * 0.97], [c9, cx9, p9.hy + 0.25 * p9.r, z9 * 1.03]]),
    people: [X.who('me', p9, [[c8, 'bump248', o9]])], fore: [(g, tl, v, t) => B.door(g, dEdge, p9.hy - 7 * p9.r, p9.hy + 9 * p9.r, 2.6 * p9.r, -f9, t - c8, o9.at), layer(BAD, 'mid')] });
  X.shake(c8 + o9.at, 12, 0.28);
  // ---------- V10 [board] "That eye got so used to the bright screen, it can't" ----------
  X.whip(c9, { zoom: 0.16 });
  X.board(B.pupilBoard, c9, c10, { label: '10 board: the screen eye vs the pillow eye', bg: '#5A4AC8', cam: X.KC(c9, [[c9, 540, 960, 1.0], [c10, 540, 990, 1.07]], false) });
  // ---------- V11 "see in the dark." (bed_adult_a_dark): Mom sits up on the bed, staring; his view: the left half black ----------
  const oM = { ex: 'scared' }, qM = seated(BAD, seatA(BAD), 'mom', 'par248', oM, -1), pM = qM.p, zM = X.headZ(pM, 420);
  X.whip(c10, { dx: 150 });
  X.shot(BAD, c10, c11, { label: "11 it can't see in the dark (Mom, half the view black)", cam: X.KC(c10, [[c10, pM.hx - 0.9 * pM.r, pM.hy + 0.85 * pM.r, zM * 0.97], [c11, pM.hx - 0.9 * pM.r, pM.hy + 0.8 * pM.r, zM * 1.04]]),
    people: [X.who('mom', pM, [[c10, 'par248', oM]], { clipBelow: pM.hy + 3.6 * pM.r })], fore: [layer(BAD, 'mid'), (g) => B.blind(g, pM.hx - 1.3 * pM.r, 0.92, 0.8 * pM.r)] });
  // ---------- V12 "Minutes later, his sight" (bed_adult_a, the lamp on): he sits on his parents' bed, blinking ----------
  const BA = 'bed_adult_a', o12 = { ex: 'worried' }, q12 = seated(BA, seatA(BA), 'hero', 'sit248', o12, -1), p12 = q12.p, z12 = X.headZ(p12, 430);
  X.whip(c11, { dx: -150 });
  X.shot(BA, c11, c12, { label: '12 minutes later (lights on, he blinks)', cam: X.KC(c11, [[c11, p12.hx - 0.5 * p12.r, p12.hy + 0.85 * p12.r, z12 * 0.97], [c12, p12.hx - 0.5 * p12.r, p12.hy + 0.8 * p12.r, z12 * 1.04]]),
    people: [X.who('me', p12, [[c11, 'sit248', o12]], { clipBelow: p12.hy + 3.6 * p12.r })], fore: [layer(BA, 'mid')] });
  // ---------- V13 "slowly comes back." (bed_adult_s): Mom + Dad on the bed edge stare at him; the black half fades away ----------
  const BS = 'bed_adult_s', sp = pt(BS, 'seat'), spp = ppm(BS, 'seat'), oP = { ex: 'worried' }, oD = { ex: 'shocked', ph: 1.3 };
  const pTry = X.place(BS, [sp[0], sp[1], spp], 'mom', 'par248', oP, 0.25, 1, { by: 'hip' }), dd = 1.8 * pTry.r;
  const qP = seated(BS, [sp[0] - dd, sp[1], spp], 'mom', 'par248', oP, 1), qD = seated(BS, [sp[0] + dd, sp[1], spp], 'dad', 'par248', oD, -1), pP = qP.p, pD = qD.p;
  const z13 = min(X.headZ(pP, 380), 1000 / (pD.hx - pP.hx + 3.8 * pP.r)), cx13 = (pP.hx + pD.hx) / 2 - 0.4 * pP.r, cy13 = (pP.hy + pD.hy) / 2 + 1.0 * pP.r;
  X.whip(c12, { dx: 150 });
  X.shot(BS, c12, c13, { label: '13 his sight slowly comes back (Mom + Dad staring)', cam: X.KC(c12, [[c12, cx13, cy13, z13 * 0.97], [c13, cx13, cy13, z13 * 1.03]]),
    people: [X.who('mom', pP, [[c12, 'par248', oP]]), X.who('dad', pD, [[c12, 'par248', oD]])], fore: [(g, tl, v, t) => B.blind(g, pP.hx - 1.4 * pP.r, 0.92 * (1 - ss((t - c12 - 0.15) / 0.9)), 0.8 * pP.r)] });
  // ---------- V14 [board] "The next night, he looks up what happened." ----------
  X.whip(c13, { zoom: 0.16 });
  X.board(B.searchBoard, c13, tGag, { label: '14 board: he looks it up (2:00 AM)', bg: '#1A1650', cam: X.KC(c13, [[c13, 540, 960, 1.0], [tGag, 540, 980, 1.06]], false) });
  X.key(c13 + 0.1, tGag, 'search', () => [220, 300, 860, 1580]);
  // ---------- V15 THE GAG, HARD CUT (music stops) "In bed. With one eye.": the same pose again, one eye in the pillow, the phone lit ----------
  lieShot(BD, tGag, END, { tilt: 0.3, shut: 1, ex: 'calm' }, '15 in bed, with one eye (the same habit)', 430, 1.1);
  // ---------- plates: seats ----------
  for (const a of ANG) regPlate(a, () => (SE[a] || []).forEach((f) => f()));
  // ---------- captions + sound (X.done keeps <= 1 whoosh per 3 cuts, nothing on "Here's", nothing stacked; the music bed stops at the gag) ----------
  X.caps({ em: ['scrolled', 'bed', 'blind', "here's", 'two', 'morning', 'side', 'dark', 'pillow', 'bright', 'screen', 'phone', 'nothing', 'panics', 'runs', 'door', 'see', 'minutes', 'back', 'night', 'happened', 'one', 'eye'], yAt: () => 1480 });
  X.sf(c1 - 0.1, 'whoosh', -12); X.sf(tB + 0.05, 'lowhit', -14); X.sf(w(2, 'two') + 0.3, 'ding', -18); X.sf(c4 - 0.1, 'whoosh', -12); X.sf(c6 - 0.15, 'thump', -20);
  X.sf(c7 - 0.1, 'whoosh', -11); X.sf(c8 + o9.at, 'thump', -8); X.sf(c9 - 0.1, 'whoosh', -12); X.sf(c13 - 0.1, 'whoosh', -12); X.sf(tGag, 'lowhit', -10);
  return X.done({ music: { t0: 0, t1: tGag }, beds: [[0, c1, 'room'], [c3, c4, 'room']] });
}
