// kit/wide/v3l213.js (s213 "What If You Ate Raw Cookie Dough", night builder B5, 2026-12-17, REAL-people look). Shot list: Videos\Powerbound\shorts-v3\READY-1217\s213-SHOTLIST.md (v2 section)
// Journey: he eats a huge spoonful of raw dough (frame 0) -> the hospital bed (vague) -> rewind -> baking with his little sister -> he eats half the bowl -> the eggs get the blame
// -> the germs came from the field in the flour (board) -> class, 3 days on -> cramps -> the bathroom all night (clock spins) -> a week on, the calendar, worried -> the ER
// -> the poison at his kidneys (board) -> the blood-cleaning machine -> she bakes the rest -> TWIST: she eats them at his bedside. Places: kitchen, er2, class (NEW), bath, bedroom, er_adult + 2 boards.
// Seated-at-a-desk/table people are the standing rig placed by the head + clipBelow + the mid layer (like s201's table); bath + bed edge are real seated acts with seat marks.
import { S0, ss, cl, lerp, glow, contact, pt, ppm, layer, regPlate, clockFace, clockHands, INK, clinicSeat, CAST } from '../lib/short.js';
import '../lib/real.js';
import * as B3 from '../lib/boards213.js';
const ANG = ['kitchen_b', 'er2_b', 'kitchen_w', 'kitchen_d', 'class_a', 'class_b', 'bath_s_night', 'bath_w_night', 'bed_teen_a', 'er_adult_a', 'er2_a', 'er2_c', 'kitchen_b_night'];
const X = await S0('s213-raw-cookie-dough', ANG);
const { sin, cos, max, min, PI } = Math;
CAST.sisR = { ...CAST.kidB, top: '#FF4F9A', pants: '#2F4C82' };   // his little sister: pink tee (kidB is yellow like him)
CAST.mateR = { ...CAST.girlC, top: '#3FA8E8' };
const WHO = 'guyA', SIS = 'sisR', MATE = 'mateR', SKIN = '#5E3B27', KIDM = 0.2;
export default function spec() {
  const { w, L0 } = X, END = X.dur;
  // ---- cuts on words (timeline.json words) ----
  const tAnd = w(1, 'and') - 0.03, tWhy = w(1, "here's"), tBak = w(2, 'baking') - 0.03, tHe = w(2, 'he') - 0.03, tEv = w(3, 'everyone') - 0.03, tBut = w(3, 'but') - 0.03;
  const tThree = w(4, 'three') - 0.03, tHis4 = w(4, 'his') - 0.03, tCr = w(4, 'cramps'), tThat = w(5, 'that') - 0.03, tHrs = w(5, 'hours'), tFor = w(5, 'for') - 0.03, tA6 = w(6, 'a') - 0.03, tBar = w(6, 'barely');
  const tIn = w(7, 'in') - 0.03, tA7 = w(7, 'a'), tWr = w(7, 'wrecking'), tL8 = L0(8), tMach = w(8, 'machine'), tThat8 = w(8, 'that') - 0.03, tHis9 = w(9, 'his') - 0.03, tAnd9 = w(9, 'and') - 0.03;
  const kidPt = (ang, key, dx, dy) => { const [x, y] = pt(ang, key), m = ppm(ang, key); return [x + dx * m, y + dy * m, m]; };   // [px, py, ppm] near a plate point
  // ---------- 1. frame 0: at the kitchen table, a HUGE spoonful of raw dough going in straight from the bowl, his little sister watching ----------
  const B = 'kitchen_b', HEADK = [0, 1.15, -1.18], SISK = [-0.42, 1.0, -1.18], kb = X.place(B, HEADK, WHO, 'eat', { prop: 'spoonDough', bites: 2, gap: 0.8 }, 0.25, 1), clipB = X.proj(B, [0, 0.78, -1.03])[1];   // s201 table rule: head 0.37 m over the table
  const sb = X.place(B, SISK, SIS, 'calmWatch', { ex: 'curious' }, KIDM, 1), bowlB = [kb.hx + 0.35 * kb.r, clipB + 15], sBo = 0.9, cx1 = (sb.hx - sb.r - 50 + kb.hx + kb.r + 80) / 2;
  const cy1 = (z) => bowlB[1] - 690 / z;   // the bowl stays below the caption band
  X.shot(B, 0, tAnd, { label: '1 he eats raw cookie dough', cam: X.KC(0, [[0, cx1, cy1(1.12), 1.12], [tAnd, cx1 + 20, cy1(1.19), 1.19]]),
    people: [X.who('me', kb, [[-0.55, 'eat', { prop: 'spoonDough', bites: 2, gap: 0.8 }]], { clipBelow: clipB }), { ...X.who('sis', sb, [[-1, 'calmWatch', { ex: 'curious', ph: 0.3 }]], { clipBelow: clipB }), yaw: 0.6 }],
    fore: [layer(B, 'mid'), (g, tl, v, t) => B3.doughBowl(g, bowlB[0], bowlB[1], sBo, t, { level: 1 })] });
  X.key(0, tAnd, 'bowl', () => [bowlB[0] - 180 * sBo, bowlB[1] - 50 * sBo, bowlB[0] + 180 * sBo, bowlB[1] + 150 * sBo]);
  // ---------- 2. "and ended up in the hospital. Here's what happened.": er2_b, him weak in the bed, the monitor; a 3-framing push; the rewind on Here's ----------
  const Bb = 'er2_b', LA = { ex: 'tired', toss: 0.16, up: 0.25 }, pb = X.place(Bb, 'head', WHO, 'lieAwake', LA, 0.25, 1), monB = pt(Bb, 'monitor'), z2 = X.headZ(pb, 320);
  X.whip(tAnd, { zoom: 0.14 });
  X.shot(Bb, tAnd, tBak, { label: '2 ended up in the hospital, here is what happened', so: { mon: 1 }, cam: X.KC(tAnd, [[tAnd, (pb.hx + monB[0]) / 2, (pb.hy + monB[1]) / 2 + 0.3 * pb.r, z2], [tAnd + 1.0, (pb.hx + monB[0]) / 2 + 0.4 * pb.r, (pb.hy + monB[1]) / 2 + 0.4 * pb.r, z2 * 1.14],
      [tWhy + 0.4, pb.hx - 0.6 * pb.r, pb.hy + 0.3 * pb.r, z2 * 1.32], [tBak, pb.hx - 0.5 * pb.r, pb.hy + 0.25 * pb.r, z2 * 1.42]]),
    people: [{ ...X.who('me', pb, [[tAnd - 2, 'lieAwake', LA]], { clipBelow: pb.hy + pb.r * 0.95 }), front: true }], fore: [layer(Bb, 'mid')] });
  X.over.push((g, t) => { if (t < tWhy - 0.1 || t >= tBak) return; const k = ss((t - tWhy + 0.1) / 0.3); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(150,110,255,${0.4 * k})`; g.fillRect(0, 0, 1080, 1920); g.restore();
    g.save(); g.globalAlpha = k; g.translate(540, 360); const sc = 1 + 0.06 * sin(t * 9); g.scale(sc, sc); g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 10; for (const dx of [-70, 70]) { g.beginPath(); g.moveTo(dx + 80, -90); g.lineTo(dx - 70, 0); g.lineTo(dx + 80, 90); g.closePath(); g.fill(); g.stroke(); } g.restore(); });
  // ---------- 3. "Baking with his little sister,": kitchen_w, both at the table, she rolls dough balls onto the tray (they pop on), he grins ----------
  const Wk = 'kitchen_w', kw = X.place(Wk, HEADK, WHO, 'calmWatch', { ex: 'grin' }, 0.25, 1), sw = X.place(Wk, SISK, SIS, 'calmWatch', { ex: 'happy' }, KIDM, 1), clipW = X.proj(Wk, [0, 0.78, -1.03])[1];
  const trW = X.proj(Wk, [-0.2, 0.8, -0.92]), sTr = 0.45, z3 = X.headZ(kw, 290), cy3 = (z) => trW[1] - 690 / z;
  X.whip(tBak, { dx: -150 });
  X.shot(Wk, tBak, tHe, { label: '3 baking with his little sister', cam: X.KC(tBak, [[tBak, trW[0] + 10, cy3(z3), z3], [tHe, trW[0] + 20, cy3(z3 * 1.07), z3 * 1.07]]),
    people: [{ ...X.who('me', kw, [[tBak - 1, 'calmWatch', { ex: 'grin', ph: 0.1 }]], { clipBelow: clipW }), yaw: -0.5 }, { ...X.who('sis', sw, [[tBak - 1, 'calmWatch', { ex: 'happy', ph: 0.6 }]], { clipBelow: clipW }), yaw: 0.6 }],
    fore: [layer(Wk, 'mid'), (g, tl, v, t) => { B3.cookieTray(g, trW[0], trW[1], sTr, t, { n: 2 + cl((t - tBak) / 1.2) * 4 }); const bw = X.proj(Wk, [0.25, 0.8, -0.92]); B3.doughBowl(g, bw[0], bw[1], 0.42, t, { level: 0.95, spoon: 1 }); }] });
  X.key(tBak, tHe, 'tray', () => [trW[0] - 260 * sTr, trW[1] - 80 * sTr, trW[0] + 260 * sTr, trW[1] + 80 * sTr]);
  // ---------- 4. "he eats half the dough.": back to the table front, closer: spoonful after spoonful, the bowl drains to half ----------
  const kb4 = X.place(B, HEADK, WHO, 'eat', { prop: 'spoonDough', bites: 2, gap: 0.55 }, 0.25, 1), z4 = X.headZ(kb4, 400), cy4 = (z) => bowlB[1] - 690 / z;
  X.whip(tHe, { zoom: 0.12 });
  X.shot(B, tHe, tEv, { label: '4 he eats half the dough', cam: X.KC(tHe, [[tHe, kb4.hx + 0.25 * kb4.r, cy4(z4), z4], [tEv, kb4.hx + 0.2 * kb4.r, cy4(z4 * 1.08), z4 * 1.08]]),
    people: [X.who('me', kb4, [[tHe - 0.5, 'eat', { prop: 'spoonDough', bites: 2, gap: 0.55 }]], { clipBelow: clipB })],
    fore: [layer(B, 'mid'), (g, tl, v, t) => B3.doughBowl(g, bowlB[0], bowlB[1], sBo, t, { level: 1 - 0.5 * ss((t - tHe - 0.2) / 1.0) })] });
  X.key(tHe, tEv, 'bowl', () => [bowlB[0] - 180 * sBo, bowlB[1] - 50 * sBo, bowlB[0] + 180 * sBo, bowlB[1] + 150 * sBo]);
  // ---------- 5. "Everyone fears the raw eggs.": the counter insert: the cracked shells by the bowl, a red warning; on "But" the warning is crossed out, the flour bag glows ----------
  const Dd = 'kitchen_d', eggD = [720, 1770], bowlD = [1000, 1720], bagD = [1330, 1800];
  X.whip(tEv, { dx: 150 });
  X.shot(Dd, tEv, tBut, { label: '5 everyone fears the raw eggs (insert)', so: { pov: true }, cam: X.KC(tEv, [[tEv, 980, eggD[1] - 600 / 1.04, 1.04], [tBut - 0.35, 960, eggD[1] - 600 / 1.1, 1.1], [tBut, bagD[0] - 60, bagD[1] - 220, 1.5]]),
    fore: [(g, tl, v, t) => { B3.doughBowl(g, bowlD[0], bowlD[1], 1.15, t, { level: 0.5, spoon: 1 }); B3.eggShells(g, eggD[0], eggD[1], 1.25, t, { warn: ss((t - tEv - 0.2) / 0.3), cross: ss((t - tBut + 0.45) / 0.25) });
      B3.flourBag(g, bagD[0], bagD[1], 1.3, t, { glow: ss((t - tBut + 0.4) / 0.3) }); }] });
  X.key(tEv, tBut, 'eggs', () => [eggD[0] - 130, eggD[1] - 90, eggD[0] + 130, eggD[1] + 70]);
  // ---------- 6. [board] "But the germs are in the flour.": push into the flour bag (portal) -> the wheat field, germs fall on the grain, the grain pours into the bag ----------
  X.portal({ t0: tBut - 0.3, t1: tBut, at: (t) => X.scr(t, [bagD[0], bagD[1] - 200]), fn: (t) => X.pic(B3.farmBoard, t - (tBut - 0.3)) });
  X.board(B3.farmBoard, tBut, tThree, { tl0: tBut - 0.3, label: '6 board: the germs come from the field, in the flour', bg: '#4A2A8A', cam: X.KC(tBut, [[tBut, 540, 960, 1.0], [tThree, 540, 1020, 1.09]], false) });
  // ---------- 7. "Three days later, in class,": class_a, at his desk, the chalkboard + clock behind ----------
  const CA = 'class_a', CAO = { seated: 1, at: 0.7, rock: 0.6 }, pa = X.place(CA, [pt(CA, 'head')[0], pt(CA, 'deskTop')[1] - 0.4 * ppm(CA, 'head'), ppm(CA, 'head')], WHO, 'bellyClutch', CAO, 0.25, 1), zA = X.headZ(pa, 380), clipA = pt(CA, 'deskTop')[1] + 30;   // seated rig, head 0.4 m over the desk
  X.whip(tThree, { dx: 150 });
  X.shot(CA, tThree, tHis4, { label: '7 three days later, in class', cam: X.KC(tThree, [[tThree, pa.hx + 0.3 * pa.r, pa.hy + 140 / zA, zA], [tHis4, pa.hx + 0.25 * pa.r, pa.hy + 140 / (zA * 1.08), zA * 1.08]]),
    people: [X.who('me', pa, [[tThree, 'bellyClutch', CAO]], { clipBelow: clipA })], fore: [layer(CA, 'mid')] });
  // ---------- 8. "his stomach cramps hard.": class_b (the window wall), he doubles over the desk, sweat; the classmate at the next desk turns ----------
  const CB = 'class_b', CBO = { seated: 1, at: 0.15, rock: 1 }, MO = { seated: 1, ex: 'shocked' }, pc = X.place(CB, [pt(CB, 'head')[0], 2240 - 0.4 * ppm(CB, 'head'), ppm(CB, 'head')], WHO, 'bellyClutch', CBO, 0.25, 1);
  const mc = X.place(CB, [pt(CB, 'headL')[0], 1760 - 0.4 * ppm(CB, 'headL'), ppm(CB, 'headL')], MATE, 'calmWatch', MO, 0.25, 1), clipC = 2250;
  const x8a = mc.hx - mc.r - 50, x8b = pc.hx + 2.2 * pc.r, cx8 = (x8a + x8b) / 2, z8 = min(1080 / (x8b - x8a), X.headZ(pc, 400));
  X.whip(tHis4, { dx: -150 });
  X.shot(CB, tHis4, tThat, { label: '8 his stomach cramps hard', cam: X.KC(tHis4, [[tHis4, cx8, pc.hy + 140 / z8, z8], [tThat, cx8, pc.hy + 140 / (z8 * 1.07), z8 * 1.07]]),
    people: [X.who('me', pc, [[tHis4 - 0.1, 'bellyClutch', CBO]], { clipBelow: clipC }), { ...X.who('mate', mc, [[tHis4 - 1, 'calmWatch', { ...MO, ph: 0.5 }]], { clipBelow: 1780 }), yaw: 0.8 }],
    fore: [layer(CB, 'mid'), (g, tl, v, t) => { if (t > tCr) B3.sweat(g, pc.hx, pc.hy, pc.r, t); }] });
  // ---------- 9. "That night, he's stuck in the bathroom for hours.": on the closed toilet lid, clutching his belly, the wall clock spins hours; push (2 framings) ----------
  const BA = 'bath_s_night', BO = { seated: 1, at: 0.2, rock: 1 }, pt9 = X.place(BA, 'loHip', WHO, 'bellyClutch', BO, 0.25, -1, { by: 'hip' }), z9 = X.headZ(pt9, 330), ck9 = [pt9.hx - 2.3 * pt9.r, pt9.hy - 1.6 * pt9.r, 900];
  X.whip(tThat, { dx: 150 });
  X.shot(BA, tThat, tFor, { label: '9 stuck in the bathroom (the clock starts to spin)', so: { spin: tFor - 0.7 }, cam: X.KC(tThat, [[tThat, pt9.hx - 0.8 * pt9.r, pt9.hy + (960 - 780) / z9, z9], [tFor, pt9.hx - 1.0 * pt9.r, pt9.hy + (960 - 800) / (z9 * 1.1), z9 * 1.1]]),
    people: [X.who('me', pt9, [[tThat - 0.3, 'bellyClutch', BO]])], fore: [(g, tl, v, t) => { if (t > tThat + 0.4) B3.sweat(g, pt9.hx, pt9.hy, pt9.r, t); }] });
  // 9b. "for hours.": the bathroom WIDE (night), still on the lid, the wall clock spinning hours (a wide <= 1.5 s)
  const BW = 'bath_w_night', pw = X.place(BW, 'loHip', WHO, 'bellyClutch', BO, 0.25, -1, { by: 'hip' }), zW9 = max(0.8, X.headZ(pw, 210)), ckW = [pw.hx - 1.6 * pw.r, pw.hy - 2.6 * pw.r, 760];
  X.whip(tFor, { zoom: -0.12 });
  X.shot(BW, tFor, tA6, { label: '9b for hours (wide, the clock spins)', so: { spin: tFor - 0.7 }, cam: X.KC(tFor, [[tFor, pw.hx - 2.2 * pw.r, pw.hy + 170 / zW9, zW9], [tA6, pw.hx - 2.1 * pw.r, pw.hy + 170 / (zW9 * 1.05), zW9 * 1.05]]),
    people: [X.who('me', pw, [[tFor - 1.4, 'bellyClutch', BO]])] });
  // ---------- 10. "A week later, he's barely peeing.": bed_teen_a, on the bed edge, worried, a hand at his side; the wall calendar crosses off a week ----------
  const A = 'bed_teen_a', seat = X.proj(A, [-0.3, 0.54, -1.08]), AO = { seated: 1, at: 0.1, rock: 1 }, pbd = X.place(A, seat, WHO, 'bellyClutch', AO, 0.25, 1, { by: 'hip' }), zBd = X.headZ(pbd, 400), chA = pt(A, 'chestTop');
  const calA = X.proj(A, [0.12, 1.3, -2.18]);
  X.whip(tA6, { dx: -150 });
  X.shot(A, tA6, tIn, { label: '10 a week later, barely peeing', cam: X.KC(tA6, [[tA6, (pbd.hx + calA[0]) / 2, pbd.hy + 0.9 * pbd.r, zBd * 0.95], [tIn, (pbd.hx + calA[0]) / 2 - 0.2 * pbd.r, pbd.hy + 0.85 * pbd.r, zBd * 1.03]]),
    people: [X.who('me', pbd, [[tA6 - 0.2, 'bellyClutch', AO]], { clipBelow: chA[1] })], fore: [layer(A, 'mid')] });
  X.key(tA6, tIn, 'calendar', () => [calA[0] - 0.13 * calA[2], calA[1] - 0.12 * calA[2], calA[0] + 0.13 * calA[2], calA[1] + 0.12 * calA[2]]);
  // ---------- 11. "In the ER,": er_adult_a, him in the ER bed in pain, the monitor racing, the doctor looking at him ----------
  const EA = 'er_adult_a', pe = X.place(EA, [0, 0.93, -2.27], WHO, 'bedHead', { exAt: [[0, 'pain']] }, 0.25, 1), zE = X.headZ(pe, 360), monE = pt(EA, 'monitor'), bellyE = [pe.hx + 2.6 * pe.r, pe.hy + 0.9 * pe.r];
  X.whip(tIn, { zoom: 0.14 });
  X.shot(EA, tIn, tA7, { label: '11 in the ER', so: { mon: 1 }, cam: X.KC(tIn, [[tIn, (pe.hx + monE[0]) / 2 + 0.4 * pe.r, pe.hy - 0.2 * pe.r, zE * 0.95], [tA7 - 0.3, (pe.hx + monE[0]) / 2 + 0.6 * pe.r, pe.hy - 0.1 * pe.r, zE * 1.0], [tA7, bellyE[0], bellyE[1], zE * 1.25]]),
    people: [{ ...X.who('me', pe, [[tIn - 2, 'bedHead', { exAt: [[0, 'pain']] }]], { clipBelow: pe.hy + pe.r * 0.95 }), front: true }], fore: [layer(EA, 'blanket'), layer(EA, 'rails')] });
  // ---------- 12. [board] "a germ poison is wrecking his kidneys.": push into his side (portal) -> his lower back drawn open: spine, ribs, two kidneys, purple poison streams in ----------
  const kO = { hitAt: tWr - (tA7 - 0.3) - 0.1, skin: SKIN, shirt: '#F2B233' };
  X.portal({ t0: tA7 - 0.3, t1: tA7, at: (t) => X.scr(t, bellyE), fn: (t) => X.pic(B3.kidneyBoard, t - (tA7 - 0.3), kO) });
  X.board(B3.kidneyBoard, tA7, tL8, { tl0: tA7 - 0.3, label: '12 board: the poison wrecks his kidneys', bg: '#1A1446', o: kO, cam: X.KC(tA7, [[tA7, 540, 960, 0.96], [tL8, 540, 985, 1.04]], false) });
  // ---------- 13. "He's hooked up to a machine": er2_a, in bed, red tubes from his arm into the machine beside the bed ----------
  const E2 = 'er2_a', pm = X.place(E2, 'head', WHO, 'bedHead', { exAt: [[0, 'tired']] }, 0.25, 1), z13 = X.headZ(pm, 360), mA = [pm.hx + 2.9 * pm.r, pm.hy + 0.2 * pm.r], sMA = 1.35, armA = [pm.hx + 1.3 * pm.r, pm.hy + 1.5 * pm.r];
  X.whip(tL8, { zoom: -0.12 });
  X.shot(E2, tL8, tThat8, { label: '13 hooked up to a machine', cam: X.KC(tL8, [[tL8, (pm.hx - 1.25 * pm.r + mA[0] + 180 * sMA) / 2, pm.hy - 0.5 * pm.r, min(z13, 1080 / (mA[0] + 180 * sMA - pm.hx + 1.25 * pm.r))], [tThat8, (pm.hx - 1.25 * pm.r + mA[0] + 180 * sMA) / 2, pm.hy - 0.55 * pm.r, min(z13, 1080 / (mA[0] + 180 * sMA - pm.hx + 1.25 * pm.r)) * 1.05]]),
    people: [{ ...X.who('me', pm, [[tL8 - 2, 'bedHead', { exAt: [[0, 'tired']] }]], { clipBelow: pm.hy + pm.r * 0.95 }), front: true }],
    fore: [layer(E2, 'blanket'), layer(E2, 'rails'), (g, tl, v, t) => { B3.dialysis(g, mA[0], mA[1], sMA, t, armA, { flow: ss((t - tMach + 0.3) / 0.4) }); tape(g, armA, pm.r); }] });
  X.key(tL8, tThat8, 'machine', () => [mA[0] - 150 * sMA, mA[1] - 620 * sMA, mA[0] + 150 * sMA, mA[1]]);
  // ---------- 14. "that cleans his blood.": er2_c INSERT (pov, no face): the machine close: the pump turns, the blood loops through the filter, the tubes run off to his arm ----------
  const E3 = 'er2_c', mC = [1300, 2250], sMC = 1.3, armC = [700, 1900];
  X.whip(tThat8, { dx: 150 });
  X.shot(E3, tThat8, tHis9, { label: '14 that cleans his blood (machine insert)', so: { pov: true }, cam: X.KC(tThat8, [[tThat8, mC[0] - 20, mC[1] - 480 * sMC, 1.75], [tHis9, mC[0] - 10, mC[1] - 470 * sMC, 1.9]]),
    fore: [layer(E3, 'blanket'), layer(E3, 'rails'), (g, tl, v, t) => B3.dialysis(g, mC[0], mC[1], sMC, t, armC, { flow: 1 })] });
  X.key(tThat8, tHis9, 'pump', () => [mC[0] - 90 * sMC, mC[1] - 400 * sMC, mC[0] + 120 * sMC, mC[1] - 180 * sMC]);
  // ---------- 15. "His sister baked the rest,": the kitchen at night, she stands behind the table with a tray of golden cookies, holds one up, proud ----------
  const BN = 'kitchen_b_night', ps = X.place(BN, [0.05, 1.08, -1.25], SIS, 'holdShow', { prop: 'cookieG', at: 0.55, ex: 'proud' }, KIDM, 1), z15 = X.headZ(ps, 380), trN = X.proj(BN, [0.05, 0.8, -0.9]), sTN = 0.8;
  X.whip(tHis9, { dx: -150 });
  X.shot(BN, tHis9, tAnd9, { label: '15 his sister baked the rest', cam: X.KC(tHis9, [[tHis9, ps.hx, trN[1] - 600 / z15, z15], [tAnd9, ps.hx + 10, trN[1] - 600 / (z15 * 1.07), z15 * 1.07]]),
    people: [X.who('sis', ps, [[tHis9, 'holdShow', { prop: 'cookieG', at: 0.55, ex: 'proud' }]], { clipBelow: clipB })],
    fore: [layer(BN, 'mid'), (g, tl, v, t) => B3.cookieTray(g, trN[0], trN[1], sTN, t, { n: 6, gold: 1, steam: 1 })] });
  X.key(tHis9, tAnd9, 'tray', () => [trN[0] - 260 * sTN, trN[1] - 80 * sTN, trN[0] + 260 * sTN, trN[1] + 80 * sTN]);
  // ---------- 16. THE TWIST (hard cut, music stops, low hit): er2_b, she munches the golden cookies right next to his bed, crumbs fall on him; he watches, sad ----------
  const pb2 = X.place(Bb, 'head', WHO, 'bedHead', { exAt: [[0, 'sad']] }, 0.25, 1), sb2 = X.place(Bb, [880, 1400, 990], SIS, 'eat', { prop: 'cookieG', bites: 2, gap: 0.75 }, KIDM, 1);
  const cx16 = (sb2.hx - sb2.r + pb2.hx + pb2.r) / 2, z16 = min(1080 / (pb2.hx + pb2.r + 60 - (sb2.hx - sb2.r - 60)), X.headZ(pb2, 400)), cy16 = (sb2.hy + pb2.hy) / 2, plate16 = [sb2.hx + 0.6 * sb2.r, 1820];
  X.shot(Bb, tAnd9, END, { label: '16 twist: she eats them next to his hospital bed', so: { mon: 1 }, cam: X.KC(tAnd9, [[tAnd9, cx16, cy16, z16], [END, cx16 + 10, cy16 - 10, z16 * 1.08]]),
    people: [{ ...X.who('me', pb2, [[tAnd9 - 1, 'bedHead', { exAt: [[0, 'sad']] }]], { clipBelow: pb2.hy + pb2.r * 0.95 }), front: true }, { ...X.who('sis', sb2, [[tAnd9 - 0.45, 'eat', { prop: 'cookieG', bites: 2, gap: 0.75 }]], { clipBelow: 1780 }), yaw: 0.4 }],
    fore: [layer(Bb, 'mid'), (g, tl, v, t) => { plateC(g, plate16[0], plate16[1], 0.5, t); crumbs(g, sb2.hx + 0.6 * sb2.r, sb2.hy + 0.9 * sb2.r, sb2.r, t - tAnd9); }] });
  X.key(tAnd9, END, 'cookies', () => [plate16[0] - 140, plate16[1] - 50, plate16[0] + 140, plate16[1] + 40]);
  // ---------- small 2D helpers ----------
  function tape(g, a, r) { g.save(); g.translate(a[0], a[1]); g.rotate(-0.3); g.fillStyle = '#F4F0E6'; g.fillRect(-0.35 * r, -0.12 * r, 0.7 * r, 0.24 * r); g.lineWidth = 3; g.strokeStyle = INK; g.strokeRect(-0.35 * r, -0.12 * r, 0.7 * r, 0.24 * r); g.restore(); }
  function plateC(g, x, y, s, u) { g.save(); g.translate(x, y); g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(6, 14, 230 * s, 50 * s, 0, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(0, 0, 230 * s, 56 * s, 0, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
    for (let i = 0; i < 4; i++) B3.doughBall(g, (-120 + 80 * i) * s, (-12 + (i % 2) * 14) * s, 48 * s, 1, i + 3); g.restore(); }
  function crumbs(g, x, y, r, u) { if (u < 0.5) return; for (let i = 0; i < 8; i++) { const q = ((u * 0.9 + i / 8) % 1), xx = x + (i % 3 - 1) * 0.25 * r + 0.6 * r * q, yy = y + q * 2.2 * r; g.fillStyle = `rgba(217,151,62,${1 - q})`; g.beginPath(); g.arc(xx, yy, 0.05 * r + 2, 0, 7); g.fill(); } }
  // ---------- plates: the live details ----------
  const monLine = (mon, s) => (g, tl, v, so, t) => { if (!so.mon) return; g.save(); g.strokeStyle = '#4AFF8A'; g.lineWidth = 6 * s; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = mon[0] - 110 * s + i * 5.5 * s, ph2 = (i / 40 * 3 - t * 3.0) % 1, y = mon[1] + (Math.abs(((ph2 + 1) % 1) - 0.5) < 0.05 ? -45 * s : 0); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore(); glow(g, mon[0], mon[1], 240 * s, 'rgba(80,255,140,0.8)', 0.55); };
  regPlate(B, (g, tl, v, so, t) => { const l = pt(B, 'window'); glow(g, l[0], l[1] + 200, 420, 'rgba(255,220,150,0.5)', 0.5 + 0.05 * sin(t * 3)); });
  regPlate(BN, (g, tl, v, so, t) => glow(g, ps.hx, ps.hy - 2 * ps.r, 5 * ps.r, 'rgba(255,210,140,0.55)', 0.55));
  regPlate(Bb, monLine(monB, 1.0)); regPlate(Wk); regPlate(Dd, (g, tl, v, so, t) => { const m = pt(Dd, 'mwClock'); glow(g, m[0], m[1], 60, 'rgba(80,255,140,0.8)', 0.7); });
  const sCA = clinicSeat(X, { p: pa, act: 'bellyClutch', o: CAO }), sCB = clinicSeat(X, { p: pc, act: 'bellyClutch', o: CBO }), sMC2 = clinicSeat(X, { p: mc, act: 'calmWatch', o: MO });
  regPlate(CA, (g, tl, v, so, t) => { sCA(); g.save(); g.fillStyle = '#005227'; g.fillRect(560, 680, 640, 500); g.fillStyle = 'rgba(240,250,240,0.92)'; g.font = '900 90px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('QUIZ FRIDAY', 880, 1000); g.font = '900 84px Arial'; g.fillText('y = 2x + 3', 880, 1130); g.restore(); });
  regPlate(CB, () => { sCB(); sMC2(); });
  const s9 = clinicSeat(X, { p: pt9, act: 'bellyClutch', o: BO }), s9w = clinicSeat(X, { p: pw, act: 'bellyClutch', o: BO }), sA = clinicSeat(X, { p: pbd, act: 'bellyClutch', o: AO });
  regPlate(BA, (g, tl, v, so, t) => { s9(); clockFace(g, ck9, 0.16 * ck9[2]); const u = so.spin != null ? max(0, t - so.spin) : 0; clockHands(g, ck9, 0.16 * ck9[2], 22 * 60 + 150 * u); if (u > 0) glow(g, ck9[0], ck9[1], 0.3 * ck9[2], 'rgba(255,230,150,0.8)', 0.5); });
  regPlate(BW, (g, tl, v, so, t) => { s9w(); clockFace(g, ckW, 0.16 * ckW[2]); const u = so.spin != null ? max(0, t - so.spin) : 0; clockHands(g, ckW, 0.16 * ckW[2], 22 * 60 + 150 * u); glow(g, ckW[0], ckW[1], 0.3 * ckW[2], 'rgba(255,230,150,0.8)', 0.5); });
  regPlate(A, (g, tl, v, so, t) => { sA(); B3.calendarWall(g, calA[0], calA[1], calA[2] / 1000 * 0.95, t, cl((t - tA6 - 0.15) / 1.3)); const l = pt(A, 'lamp'); glow(g, l[0], l[1], 280, 'rgba(255,190,110,0.5)', 0.5); });
  regPlate(EA, monLine(monE, 1.4)); regPlate(E2); regPlate(E3);
  // ---------- captions + sound ----------
  X.caps({ em: ['raw', 'cookie', 'hospital', "here's", 'sister', 'half', 'eggs', 'germs', 'flour', 'three', 'cramps', 'night', 'hours', 'week', 'barely', 'poison', 'kidneys', 'machine', 'blood', 'baked', 'ate', 'bed'], yAt: (t) => (t >= tAnd9 ? 300 : t < tBut ? 560 : 1400) });   // kitchen + ER-1 + insert rows: faces / the bowl sit in the low band
  X.sf(0.3, 'chew', -16); X.sf(1.1, 'chew', -18); X.sf(tAnd - 0.1, 'whoosh', -12); X.sf(tAnd + 0.15, 'beep', -20); X.sf(tAnd + 0.95, 'beep', -20); X.sf(tWhy, 'rewind', -14);
  X.sf(tBak - 0.1, 'whoosh', -12); X.sf(tBak + 0.4, 'pop', -18); X.sf(tBak + 0.8, 'pop', -18); X.sf(tBak + 1.1, 'pop', -18); X.sf(tHe - 0.1, 'whoosh', -12); X.sf(tHe + 0.6, 'chew', -16); X.sf(tHe + 1.15, 'chew', -16);
  X.sf(tEv - 0.1, 'whoosh', -12); X.sf(tEv + 0.25, 'beep', -16); X.sf(tBut - 0.4, 'scan', -16); X.sf(tBut - 0.1, 'whoosh', -10); X.sf(tBut + 0.6, 'pop', -18);
  X.sf(tThree - 0.1, 'whoosh', -12); X.sf(tHis4 - 0.1, 'whoosh', -12); X.sf(tCr, 'heartbeat', -12); X.sf(tCr + 0.45, 'heartbeat', -12); X.sf(tThat - 0.1, 'whoosh', -12); X.sf(tHrs - 0.5, 'tick', -16); X.sf(tHrs, 'tick', -16);
  X.sf(tA6 - 0.1, 'whoosh', -12); X.sf(tBar, 'heartbeat', -16); X.sf(tIn - 0.1, 'whoosh', -12); X.sf(tIn + 0.1, 'alarm', -20); X.sf(tA7 - 0.3, 'whoosh', -10); X.sf(tWr, 'lowhit', -14);
  X.sf(tL8 - 0.1, 'whoosh', -12); X.sf(tMach, 'beep', -18); X.sf(tThat8 - 0.1, 'whoosh', -12); X.sf(tThat8 + 0.4, 'beep', -20); X.sf(tHis9 - 0.1, 'whoosh', -12); X.sf(tHis9 + 0.3, 'pop', -16);
  X.sf(tAnd9, 'lowhit', -8); X.sf(tAnd9 + 0.5, 'chew', -14); X.sf(tAnd9 + 1.25, 'chew', -14);
  return X.done({ music: { t0: 0, t1: tAnd9, gainRel: -18 }, beds: [[0, tEv, 'room']] });
}
