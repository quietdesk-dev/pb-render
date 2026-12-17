// kit/wide/v3l210.js (s210 "What If You Laughed So Hard You Passed Out", night builder B11, 2026-12-17, REAL-people look). Shot list: Videos\Powerbound\shorts-v3\READY-1217\s210-SHOTLIST.md
// Boss ruling: the diner (diner2_a + diner_b + the floor insert) <= 35 % / <= 5 s in a row. Non-diner: the ER hook, the car POV to the diner, the sinus / chest / face-drain
// explainer boards, the group-chat board, the street ambulance, the ER doctor, the living-room gag. Every action in the voice happens on screen on its word.
import { S0, ss, cl, lerp, glow, pt, layer, regPlate, INK, CAST, ACTIONS, clinicSeat, carPovHands } from '../lib/short.js';
import { reach, shoulderOf, legTo } from './people.js';
import '../lib/real.js';
import * as B from '../lib/boards210.js';
import { ambulance208 } from '../lib/boards208.js';
const ANG = ['diner2_a', 'er_adult_a', 'car_v_lot', 'diner_b', 'er_adult_b', 'street_w', 'living_a'];
const X = await S0('s210-laughed-passed-out', ANG);
const { sin, cos, max, min, PI, abs } = Math, A = ACTIONS;
const bump = (t, a, b) => max(0, sin(cl((t - a) / (b - a)) * PI));
// ---- cast: hero guyC (flushed / pale variants), buddy guyE, friend girlD, doctor docA, dad = oldA with the hero's skin ----
CAST.heroR = { ...CAST.guyC, skin: B.SKIN210.red }; CAST.heroP = { ...CAST.guyC, skin: B.SKIN210.pale }; CAST.dad210 = { ...CAST.oldA, skin: B.SKIN210.base };
// ---- spec-local acts ----
const baseP = (t, o) => (o && o.seated ? A.seated(t, { furn: false }) : A.stand(t));
// roar: a big laugh. fwd 0 = head thrown back, 1 = doubled over; pound = table pounds per second (fist); ph = phase
A.roar210 = (t, o = {}) => { const P = baseP(t, o), sh = sin(t * 15 + (o.ph || 0)), k = ss(t / 0.25), fw = o.fwd ?? 0;
  P.lean += lerp(-0.12, 0.42, fw) * k + 0.04 * sh; P.head += lerp(-0.34, 0.1, fw) * k + 0.05 * sh; P.ex = o.ex || 'grin'; P.mouth = (o.mouth ?? 0.7) + 0.25 * abs(sh);
  const S = shoulderOf(P), pd = o.pound ? max(0, sin(t * 2 * PI * o.pound + (o.ph || 0))) : 0; reach(P, 'F', [S[0] + 42, S[1] + 60 + 34 * pd], 0.5); P.hF = 'fist'; P.aB = [0.3 + 0.04 * sh, 1.15, 0]; return P; };
// a dad's joke: talks (mouth) then cracks himself up at o.at
A.joke210 = (t, o = {}) => { if (t >= (o.at ?? 1)) return A.roar210(t - o.at, { ...o, fwd: 0.5, pound: 2, ph: 1 }); const P = baseP(t, o), S = shoulderOf(P); P.mouth = 0.25 + 0.25 * abs(sin(t * 11)); P.ex = 'sly'; P.head = 0.05 * sin(t * 3);
  reach(P, 'F', [S[0] + 40 + 8 * sin(t * 4), S[1] + 30], 1.2); P.hF = 'open'; return P; };
// loses it (doubled over, pounding), then can't breathe at o.chok: a hand on the chest, mouth wide, no air
A.losesIt210 = (t, o = {}) => { const ch = ss((t - (o.chok ?? 99)) / 0.3), P = A.roar210(t, { fwd: 0.85, pound: ch > 0.5 ? 0 : 2.6, ex: ch > 0.5 ? 'pain' : 'grin', mouth: 0.75 });
  if (ch > 0) { const S = shoulderOf(P); reach(P, 'B', [S[0] + 20, S[1] + 26], 1.2); P.hB = 'palm'; P.head -= 0.12 * ch; P.mouth = 0.9; } return P; };
// both hands on his heart, silent shaking laugh
A.heart210 = (t, o = {}) => { const P = A.stand(t), sh = sin(t * 17); P.lean += 0.18 + 0.03 * sh; P.head += 0.06 + 0.04 * sh; const S = shoulderOf(P);
  reach(P, 'F', [S[0] + 18, S[1] + 30], 1.3); reach(P, 'B', [S[0] + 12, S[1] + 36], 1.3); P.hF = P.hB = 'palm'; P.ex = 'pain'; P.mouth = 0.6 + 0.2 * abs(sh); return P; };
// his eyes roll back at o.at: the irises go up under the lids, the head sags back, the mouth slack
A.roll210 = (t, o = {}) => { const P = A.stand(t), k = ss((t - (o.at ?? 0.3)) / 0.5), S = shoulderOf(P); P.head += -0.22 * k + 0.03 * sin(t * 2); P.lean += -0.05 * k + 0.02 * sin(t * 1.7);
  P.ex = 'neutral'; P.lookUp = 3.6 * k; P.lookCam = 1; P.mouth = 0.22 + 0.2 * k; reach(P, 'F', [S[0] + 10, S[1] + 72], 0.2); reach(P, 'B', [S[0] + 4, S[1] + 70], 0.2); return P; };
// face-first: limp from o.roll, drops at o.at (sinks + pitches forward), lies face-down; o.slide = slides off the stool, down below the table
A.plant210 = (t, o = {}) => { const P = A.stand(t), k = ss((t - o.at) / 0.32), bo = bump(t, o.at + 0.3, o.at + 0.5), sl = o.slide != null ? ss((t - o.slide) / 0.6) : 0, S = shoulderOf(P);
  P.lean += lerp(-0.1, 0.3, k) - 0.05 * bo - 0.9 * sl; P.head += lerp(-0.2, 0.7, k) - 0.9 * sl; P.ry += 85 * k - 10 * bo + 60 * sl; legTo(P, 'F', [72, -2]); legTo(P, 'B', [62, -2]); P.ex = 'asleep'; P.mouth = 0.15; P.lookUp = 0;
  P.aF = [0.35 + 0.5 * sl, 0.65 + 0.5 * sl, 0]; P.aB = [0.25 + 0.5 * sl, 0.55 + 0.5 * sl, 0]; return P; };
// the buddy: sips through the straw, then the snort at o.at (the head jerks back, the cheeks puff)
A.snort210 = (t, o = {}) => { const at = o.at ?? 1, P = A.roar210(t, { fwd: 0.15, ph: 4, mouth: t < at ? 0.1 : 0.5 }); if (t < at) { P.puff = 1; P.ex = 'happy'; } if (t > at) { const j = bump(t, at, at + 0.28); P.head -= 0.28 * j; P.lean += 0.12 * ss((t - at - 0.15) / 0.3); P.ex = 'pain'; P.puff = t - at < 0.3 ? 1 : 0; } return P; };
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  // ---------- cuts on words ----------
  const tER = w(1, 'hard') + 0.02, tWhy = w(1, "here's"), tCar = L0(2), tSip = w(2, 'buddy') - 0.02, tSn = w(2, 'snorts'), tB0 = w(2, 'soda') - 0.08, tD6 = w(3, 'he') - 0.03, tChok = w(3, "can't") - 0.05;
  const tB1 = w(4, 'every') - 0.05, tD8 = tB1 + 2.49, tB2 = w(5, 'ten'), tD10 = tB2 + 2.47, tRoll = w(6, 'eyes'), tFall = w(6, 'and'), tDrop = w(6, 'falls'), tChat = w(6, 'pancakes') + 0.17;
  const tD13 = tChat + 2.49, tFloor = w(8, 'hits') - 0.13, tAmb = w(8, 'and'), tDoc = L0(9), tAvoid = w(9, 'avoid'), tGag = L0(10), tJoke = w(10, 'listens');
  // ---------- the diner (diner2_a): hero centre, buddy right, friend left; the contest banner covered by a PANCAKES neon ----------
  const DN = 'diner2_a', tbl = pt(DN, 'tableTop')[1], hero = X.place(DN, 'head', 'heroR', 'roar210', {}, 0.25, 1), bud = X.place(DN, [1250, 1310, 1310], 'guyE', 'roar210', {}, 0.25, -1), girl = X.place(DN, [380, 1306, 1300], 'girlD', 'roar210', {}, 0.24, 1);   // seats pulled in from +-0.5 m so a wide holds all three
  const cut = { clipBelow: tbl - 2 }, zH = X.headZ(hero, 400);
  const buddyOnly = (t0, o = {}) => [X.who('bud', bud, [[t0 - 1.3, 'roar210', { fwd: o.fwd ?? 0.2, ph: 4, pound: o.pound ? 2.6 : 0 }]], { ...cut, z: 1 })];
  const friends = (t0, o = {}) => [X.who('girl', girl, [[t0 - 1, 'roar210', { fwd: 0.3, ph: 2, pound: o.pound ? 2.2 : 0, mouth: 0.6 }]], { ...cut, z: 1 }), X.who('bud', bud, [[t0 - 1.3, 'roar210', { fwd: o.fwd ?? 0.2, ph: 4, pound: o.pound ? 2.6 : 0 }]], { ...cut, z: 1 })];
  // ---------- 1. frame 0: roaring with laughter, head thrown back, fist pounding the table ----------
  X.shot(DN, 0, tER, { label: '1 laughed so hard (diner)', cam: X.KC(0, [[0, 1028, hero.hy + 150 / 1.15, 1.15], [tER, 1020, hero.hy + 150 / 1.2, 1.2]]),
    people: [...buddyOnly(0), X.who('hero', hero, [[-0.6, 'roar210', { pound: 2.4 }]], { ...cut, z: 3 })], fore: [layer(DN, 'mid')] });
  // ---------- 2. "he passed out. Here's what happened.": out cold in the ER bed, a head bandage, the monitor; push ----------
  const E = 'er_adult_a', pe = X.place(E, X.proj(E, [0, 0.93, -2.27]), 'guyC', 'bedHead', { exAt: [[0, 'asleep']] }, 0.25, 1), mon = pt(E, 'monitor');
  X.whip(tER, { zoom: 0.14 });
  X.shot(E, tER, tCar, { label: '2 he passed out (ER), here is what happened', so: { race: 1 }, cam: X.KC(tER, [[tER, pe.hx - 1.0 * pe.r, pe.hy - 0.1 * pe.r, X.headZ(pe, 360)], [tWhy - 0.25, pe.hx - 0.9 * pe.r, pe.hy - 0.1 * pe.r, X.headZ(pe, 370)], [tWhy + 0.15, pe.hx - 0.3 * pe.r, pe.hy, X.headZ(pe, 450)], [tCar, pe.hx - 0.25 * pe.r, pe.hy, X.headZ(pe, 460)]]),
    people: [{ ...X.who('me', pe, [[tER - 2, 'bedHead', { exAt: [[0, 'asleep']] }]], { clipBelow: pe.hy + pe.r * 0.95 }), front: true }], fore: [layer(E, 'blanket'), layer(E, 'rails')] });
  X.tops(tER, tCar, [(g) => B.bandage210(g, pe)]);
  // ---------- 3. "At a diner,": POV through the windshield, rolling up to the chrome diner, the DINER neon flicks on ----------
  const CV = 'car_v_lot';
  X.whip(tCar, { dx: 150 });
  X.shot(CV, tCar, tSip, { label: '3 at a diner (car POV)', so: { pov: true, diner: tCar }, cam: X.KC(tCar, [[tCar, 810, 1560, 0.74], [tSip, 810, 1500, 0.84]]), fore: [layer(CV, 'dash'), carPovHands(CV, { t0: tCar })] });
  X.key(tCar, tSip, 'diner', () => [340, 380, 1280, 1170]);
  // ---------- 4. "his buddy snorts": the buddy sips through the straw, the snort jerk, soda at the nose; push into his nose ----------
  const SN = { at: tSn - (tSip - 0.75) }, nose = (t) => { const H = X.jointAt(bud, 'snort210', t - (tSip - 0.75), SN, 'Hd'); return [H[0], H[1] + 0.2 * bud.r]; };
  X.whip(tSip, { dx: -150 });
  X.shot(DN, tSip, tB0, { label: '4 his buddy snorts (diner)', cam: X.KC(tSip, [[tSip, 1300, bud.hy + 0.7 * bud.r, 1.62], [tSn + 0.05, 1300, bud.hy + 0.6 * bud.r, 1.66], [tB0, nose(tB0)[0], nose(tB0)[1], 1.95]]),
    people: [X.who('bud', bud, [[tSip - 0.75, 'snort210', SN]], { ...cut, z: 3 })],
    fore: [layer(DN, 'mid'), (g, tl, v, t) => { if (t > tSn) { const n = nose(t); B.spray210(g, n[0], n[1], 1.2 * bud.r, t, ss((t - tSn) / 0.12)); } }] });
  // ---------- 5. [board] "soda out his nose": inside his head, the soda flips up the back of the throat and out of the nostrils ----------
  X.portal({ t0: tB0 - 0.3, t1: tB0, at: (t) => X.scr(t, nose(t)), fn: (t) => X.pic(B.sinusBoard, t - (tB0 - 0.3), { skin: '#8D5A3B' }) });
  X.board(B.sinusBoard, tB0, tD6, { tl0: tB0 - 0.3, label: '5 board: soda out his nose', bg: '#123A4A', o: { skin: '#8D5A3B' }, cam: X.KC(tB0, [[tB0, 540, 960, 1.0], [tD6, 520, 940, 1.08]], false) });
  // ---------- 6. "He loses it and can't breathe.": diner_b 3/4, doubled over pounding the table, then a hand on the chest, no air; push into the chest ----------
  const DB = 'diner_b', tblB = pt(DB, 'tableTop')[1], hb = X.place(DB, 'head', 'heroR', 'losesIt210', {}, 0.25, 1), LO = { chok: tChok - (tD6 - 0.4) }, chestB = (t) => X.jointAt(hb, 'losesIt210', t - (tD6 - 0.4), LO, 'S');
  X.whip(tD6, { zoom: -0.14 });
  X.shot(DB, tD6, tB1, { label: '6 he loses it, cannot breathe (diner_b)', cam: X.KC(tD6, [[tD6, hb.hx + 0.4 * hb.r, hb.hy + 1.3 * hb.r, X.headZ(hb, 380)], [tChok + 0.1, hb.hx + 0.5 * hb.r, hb.hy + 1.2 * hb.r, X.headZ(hb, 400)], [tB1 - 0.3, hb.hx + 0.6 * hb.r, hb.hy + 1.5 * hb.r, X.headZ(hb, 450)]]),
    people: [X.who('hero', hb, [[tD6 - 0.4, 'losesIt210', LO]], { clipBelow: tblB - 2, z: 3 })], fore: [layer(DB, 'mid')] });
  X.shake(tD6 + 0.35, 6); X.shake(tD6 + 0.73, 6);
  // ---------- 7. [board] "Every laugh squeezes his chest, so less blood reaches": the chest opened through the polo ----------
  X.portal({ t0: tB1 - 0.3, t1: tB1, at: (t) => X.scr(t, chestB(t)), fn: (t) => X.pic(B.chest210, t - (tB1 - 0.3), {}) });
  X.board(B.chest210, tB1, tD8, { tl0: tB1 - 0.3, label: '7 board: every laugh squeezes his chest, less blood to the heart', bg: '#2E9E6A', cam: X.KC(tB1, [[tB1, 540, 960, 1.0], [tD8, 540, 1020, 1.1]], false) });
  // ---------- 8. "his heart. Ten": back at the table, both hands on his heart, silent shaking laugh; the friends still laughing ----------
  X.whip(tD8, { zoom: -0.16 });
  X.shot(DN, tD8, tB2, { label: '8 his heart (diner two-shot)', cam: X.KC(tD8, [[tD8, 1028, hero.hy + 170 / 1.1, 1.1], [tB2, 1020, hero.hy + 170 / 1.15, 1.15]]),
    people: [...buddyOnly(tD8), X.who('hero', hero, [[tD8 - 0.5, 'heart210', {}]], { ...cut, z: 3 })], fore: [layer(DN, 'mid')] });
  // ---------- 9. [board] "Ten seconds in, his face goes white.": the stopwatch hits 10, the flush drains out of his face ----------
  X.whip(tB2, { zoom: 0.16 });
  X.board(B.faceDrain, tB2, tD10, { label: '9 board: ten seconds in, his face goes white', bg: '#2A1040', o: { who: 'guyC' }, cam: X.KC(tB2, [[tB2, 540, 960, 1.0], [tD10, 540, 920, 1.07]], false) });
  // ---------- 10. "His eyes roll back,": diner_b close, pale, the eyes roll up to the whites, the head sags ----------
  const hp = X.place(DB, 'head', 'heroP', 'roll210', {}, 0.25, 1), RO = { at: tRoll - (tD10 - 0.2) + 0.1 };
  X.whip(tD10, { zoom: -0.12 });
  X.shot(DB, tD10, tFall, { label: '10 his eyes roll back (diner_b close)', cam: X.KC(tD10, [[tD10, hp.hx + 0.2 * hp.r, hp.hy + 0.5 * hp.r, X.headZ(hp, 440)], [tFall, hp.hx + 0.2 * hp.r, hp.hy + 0.45 * hp.r, X.headZ(hp, 470)]]),
    people: [X.who('hero', hp, [[tD10 - 0.2, 'roll210', RO]], { clipBelow: tblB - 2, z: 3 })], fore: [layer(DN === DB ? DN : DB, 'mid')] });
  // ---------- 11. "and he falls face-first into his pancakes.": diner2_a, he drops face-first into the stack, SPLAT (HARD cut) ----------
  const hP = X.place(DN, 'head', 'heroP', 'plant210', { at: 9 }, 0.25, 1), PO = { at: tDrop - (tFall - 0.3) + 0.15 }, land = X.jointAt(hP, 'plant210', PO.at + 0.6, PO, 'Hd'), stX = land[0] + 0.15 * hero.r, sS = 2.1 * hero.r / 165, tLand = tFall - 0.3 + PO.at + 0.3;
  const stack = (front) => (g, tl, v, t) => { const sq = ss((t - tLand + 0.05) / 0.12), sp = t > tLand - 0.05 ? cl((t - tLand + 0.05) / 0.7) : 0; if (front) B.pancakes210(g, stX, tbl - 6, sS, t, sq, sp); else B.pancakes210(g, stX, tbl - 6, sS, t, 0, 0); };
  X.shot(DN, tFall, tChat, { label: '11 falls face-first into his pancakes (diner)', cam: X.KC(tFall, [[tFall, 1010, 1640, 1.02], [tLand, 1010, 1640, 1.05], [tChat, 1015, 1665, 1.12]]),
    people: [...buddyOnly(tFall, { fwd: 0.5 }), { ...X.who('hero', hP, [[tFall - 0.3, 'plant210', PO]], { ...cut, z: 3 }), front: true }], fore: [layer(DN, 'mid')] });
  X.tops(tFall, tChat, [(g, a, b, t) => stack(true)(g, null, null, t)]);
  X.shake(tLand, 16); X.key(tFall, tChat, 'pancakes', () => [stX - 230 * sS / 2.1, tbl - 330, stX + 230 * sS / 2.1, tbl + 20]);
  // ---------- 12. [board] "His friends think he's joking and laugh": the group chat ----------
  X.whip(tChat, { dx: 150 });
  X.board(B.chat210, tChat, tD13, { label: "12 board: the friends think he's joking (group chat)", bg: '#14161E', cam: X.KC(tChat, [[tChat, 540, 960, 1.0], [tD13, 540, 1000, 1.06]], false) });
  // ---------- 13. "even harder.": the friends double over laughing, he slides off the stool below the table ----------
  const SL = { ...PO, slide: PO.at + (tD13 - 0.6 - tFall) };
  X.whip(tD13, { dx: -150 });
  X.shot(DN, tD13, tFloor, { label: '13 they laugh even harder, he slides off', cam: X.KC(tD13, [[tD13, 815, 1480, 0.86], [tFloor, 815, 1490, 0.89]]),
    people: [...friends(tD13, { pound: 1, fwd: 0.7 }), { ...X.who('hero', hP, [[tFall - 0.3, 'plant210', SL]], { ...cut, z: 3 }), front: true }], fore: [layer(DN, 'mid')] });
  X.tops(tD13, tFloor, [(g, a, b, t) => stack(true)(g, null, null, t)]);
  // ---------- 14. [board, a diner insert] "He hits his head on the floor,": BONK on the checker floor ----------
  X.whip(tFloor, { dy: 160 });
  X.board(B.floor210, tFloor, tAmb, { label: '14 board (diner floor insert): he hits his head on the floor', bg: '#1E1E26', cam: X.KC(tFloor, [[tFloor, 540, 960, 1.0], [tAmb, 540, 1000, 1.05]], false) });
  X.shake(tFloor + 0.42, 14);
  // ---------- 15. "and an ambulance rushes him to the ER.": the ambulance races down the street, lights flashing ----------
  const Wn = 'street_w', amb = (t) => { const k = ss((t - tAmb) / (tDoc - tAmb)); return [lerp(930, 470, k), lerp(1395, 1530, k), lerp(0.18, 0.62, k)]; };
  X.whip(tAmb, { dx: 150 });
  X.shot(Wn, tAmb, tDoc, { label: '15 the ambulance rushes him to the ER', cam: X.KC(tAmb, [[tAmb, 820, 1400, 1.3], [tDoc, 720, 1420, 1.15]]), fore: [layer(Wn, 'car'), (g, tl, v, t) => { const [x, y, s] = amb(t); ambulance208(g, x, y, s, t, -1); }] });
  X.key(tAmb + 0.6, tDoc, 'ambulance', (t) => { const [x, y, s] = amb(t ?? tDoc); return [x - 330 * s, y - 380 * s, x + 330 * s, y + 40 * s]; });
  // ---------- 16. "The doctor says: avoid anything too funny.": the doctor wags a finger at him (bandaged) ----------
  const EB = 'er_adult_b', pp = X.place(EB, 'head', 'guyC', 'bedHead', { exAt: [[0, 'worried']] }, 0.25, 1), pd = X.place(EB, 'doc', 'docA', 'wag', {}, 0.25, 1);
  const zD = min(X.headZ(pd, 320), 1080 / (abs(pp.hx - pd.hx) + 3 * pd.r)), cxD = (pp.hx + pd.hx) / 2, cyD = (pp.hy + pd.hy) / 2 + 0.6 * pd.r;
  X.whip(tDoc, { zoom: 0.14 });
  X.shot(EB, tDoc, tGag, { label: '16 the doctor: avoid anything too funny', cam: X.KC(tDoc, [[tDoc, cxD, cyD, zD], [tAvoid - 0.2, cxD, cyD, zD * 1.03], [tAvoid + 0.25, pd.hx + 1.6 * pd.r, pd.hy + 1.2 * pd.r, X.headZ(pd, 330)], [tGag, pd.hx + 1.6 * pd.r, pd.hy + 1.15 * pd.r, X.headZ(pd, 345)]]),
    people: [X.who('doc', pd, [[tDoc - 0.1, 'wag', {}]], { clipBelow: pt(EB, 'bedEdge')[1] }), { ...X.who('me', pp, [[tDoc - 2, 'bedHead', { exAt: [[0, 'worried']] }]], { clipBelow: pp.hy + pp.r * 0.95 }), front: true }], fore: [layer(EB, 'mid')] });
  X.tops(tDoc, tGag, [(g) => B.bandage210(g, pp)]);
  // ---------- 17. THE GAG "So now he only listens to his dad's jokes.": the couch, dad cracks himself up, he sits stone-faced, safe (HARD cut + lowhit) ----------
  const LV = 'living_a', SO = { seated: 1 }, ph = X.place(LV, 'couchHip', 'guyC', 'blank', SO, 0.25, 1, { by: 'hip' }), pdad = X.place(LV, 'couchHip2', 'dad210', 'joke210', { ...SO, at: 9 }, 0.25, -1, { by: 'hip' });
  const JO = { ...SO, at: tJoke - (tGag - 0.2) }, zL = min(X.headZ(ph, 300), 1080 / (abs(pdad.hx - ph.hx) + 4.2 * ph.r)), cxL = (ph.hx + pdad.hx) / 2, cyL = (ph.hy + pdad.hy) / 2 + 1.0 * ph.r;
  const seats = [clinicSeat(X, { p: ph, act: 'blank', o: SO }), clinicSeat(X, { p: pdad, act: 'joke210', o: JO })];
  const zIn = min(X.headZ(ph, 430), 1080 / (abs(pdad.hx - ph.hx) + 2.7 * ph.r)), tIn = tJoke + 0.5, livP = () => [X.who('dad', pdad, [[tGag - 0.2, 'joke210', JO]]), X.who('me', ph, [[tGag - 1, 'blank', SO]])];
  X.shot(LV, tGag, tIn, { label: "17 twist: only his dad's jokes now (couch two-shot)", cam: X.KC(tGag, [[tGag, cxL, cyL, zL], [tIn, cxL, cyL, zL * 1.06]]), people: livP(), fore: [layer(LV, 'table')] });
  // 17b cut-in: his stone face while dad cracks himself up
  X.shot(LV, tIn, END, { label: "17b cut-in: he listens stone-faced, both on the couch", cam: X.KC(tIn, [[tIn, cxL, cyL - 0.15 * ph.r, zIn], [END, cxL, cyL - 0.2 * ph.r, zIn * 1.04]]), people: livP(), fore: [layer(LV, 'table')] });
  // ---------- plates: live details ----------
  regPlate(DN, (g, tl, v, so, t) => { const bn = pt(DN, 'banner'); g.save(); g.fillStyle = '#1E2450'; g.beginPath(); g.roundRect(bn[0] - 520, bn[1] - 110, 1040, 220, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
    glow(g, bn[0], bn[1], 520, 'rgba(255,170,60,0.9)', 0.55); g.font = '900 150px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#FFE9B0'; g.fillText('PANCAKES', bn[0], bn[1] + 6); g.restore(); });
  regPlate(DB);
  regPlate(E, (g, tl, v, so, t) => { const s = 1.4; g.save(); g.strokeStyle = '#4AFF8A'; g.lineWidth = 7; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = mon[0] - 110 * s + i * 5.5 * s, q = (i / 40 * 3 - t * 2.5) % 1, y = mon[1] + (abs(((q + 1) % 1) - 0.5) < 0.05 ? -50 * s : 0); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
    glow(g, mon[0], mon[1], 240, 'rgba(80,255,140,0.8)', 0.55); });
  regPlate(CV, (g, tl, v, so, t) => B.diner210(g, t - (so.diner ?? 0), cl((t - (so.diner ?? 0)) / 0.2)));
  regPlate(Wn); regPlate(EB, (g, tl, v, so, t) => { const m = pt(EB, 'monitor'); glow(g, m[0], m[1], 200, 'rgba(80,255,140,0.8)', 0.4 + 0.2 * sin(t * 6)); });
  regPlate(LV, () => seats.forEach((f) => f()));
  // the colour grade (s208: color_check needed it on the real look): saturate(1.2) over the film picture, before the captions
  X.over.push((g) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'saturate(1.2)'; g.drawImage(g.canvas, 0, 0); g.restore(); });
  // ---------- captions + sound ----------
  X.caps({ em: ['laughed', 'passed', "here's", 'diner', 'snorts', 'nose', 'loses', "can't", 'squeezes', 'heart', 'ten', 'white', 'roll', 'face-first', 'pancakes', 'joking', 'harder', 'floor', 'ambulance', 'doctor', 'funny', "dad's"],
    yAt: (t) => (t >= tFall && t < tChat ? 1640 : t >= tD13 && t < tFloor ? 1100 : 1400) });
  X.sf(0.02, 'laugh', -10); X.sf(0.35, 'thump', -14); X.sf(0.77, 'thump', -14); X.sf(tER - 0.1, 'whoosh', -12); X.sf(tER + 0.1, 'beep', -20); X.sf(tER + 0.6, 'beep', -20); X.sf(tWhy, 'rewind', -14);
  X.sf(tCar - 0.1, 'whoosh', -12); X.sf(tCar + 0.15, 'ding', -18); X.sf(tSip - 0.1, 'whoosh', -12); X.sf(tSip + 0.05, 'slurp', -14); X.sf(tSn, 'sneeze', -10); X.sf(tB0 - 0.3, 'whoosh', -12); X.sf(tB0 + 0.6, 'sizzle', -12);
  X.sf(tD6 - 0.1, 'whoosh', -12); X.sf(tD6 + 0.05, 'laugh', -12); X.sf(tD6 + 0.35, 'thump', -10); X.sf(tD6 + 0.73, 'thump', -10); X.sf(tChok + 0.1, 'strain', -16); X.sf(tB1 - 0.3, 'whoosh', -12); X.sf(tB1 + 0.3, 'heartbeat', -12);
  X.sf(tD8 - 0.1, 'whoosh', -12); X.sf(tB2 - 0.1, 'whoosh', -12); X.sf(tB2 + 0.15, 'tick', -12); X.sf(tB2 + 1.2, 'heartbeat', -14); X.sf(tD10 - 0.1, 'whoosh', -12); X.sf(tRoll + 0.2, 'lowhit', -16);
  X.sf(tLand, 'squish', -6); X.sf(tLand, 'thump', -8); X.sf(tChat - 0.1, 'whoosh', -12); X.sf(tChat + 0.1, 'ding', -14); X.sf(tChat + 1.5, 'ding', -14); X.sf(tChat + 1.95, 'ding', -14); X.sf(tChat + 2.2, 'laugh', -14);
  X.sf(tD13 - 0.1, 'whoosh', -12); X.sf(tD13 + 0.05, 'laugh', -10); X.sf(tFloor - 0.1, 'whoosh', -12); X.sf(tFloor + 0.42, 'thump', -4); X.sf(tFloor + 0.5, 'boing', -14);
  X.sf(tAmb - 0.1, 'whoosh', -12); X.sf(tAmb + 0.1, 'alarm', -16); X.sf(tDoc - 0.1, 'whoosh', -12); X.sf(tDoc + 0.2, 'beep', -20); X.sf(tGag, 'lowhit', -8); X.sf(tJoke + 0.1, 'laugh', -12);
  return X.done({ music: { t0: 0, t1: tGag, gainRel: -18 }, beds: [[tER, tCar, 'ward']] });
}
